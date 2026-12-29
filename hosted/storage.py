"""Durable quota + invite ledger. No submitted source or stdout persists here."""
import hashlib
import os
import secrets
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path

ACTIVE = ("reserved", "running", "cleanup_required")


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


class Store:
    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, mode=0o700, exist_ok=True)
        fd = os.open(self.path, os.O_CREAT | os.O_RDWR, 0o600)
        os.close(fd)
        self.path.chmod(0o600)
        with self.transaction() as con:
            con.executescript("""
            CREATE TABLE IF NOT EXISTS invites (hash TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS runs (owner TEXT NOT NULL, id TEXT NOT NULL, day INTEGER NOT NULL,
                status TEXT NOT NULL, session_id TEXT, PRIMARY KEY(owner,id));
            CREATE TABLE IF NOT EXISTS tutor_attempts (owner TEXT NOT NULL, id TEXT NOT NULL,
                day INTEGER NOT NULL, PRIMARY KEY(owner,id));
            CREATE TABLE IF NOT EXISTS login_limit (window INTEGER PRIMARY KEY, attempts INTEGER NOT NULL);
            """)

    @contextmanager
    def transaction(self):
        con = sqlite3.connect(self.path, timeout=5)
        con.row_factory = sqlite3.Row
        try:
            con.execute("BEGIN IMMEDIATE")
            yield con
            con.commit()
        except BaseException:
            con.rollback()
            raise
        finally:
            con.close()

    def invite(self, owner):
        token = secrets.token_urlsafe(32)
        with self.transaction() as c:
            c.execute("INSERT INTO invites VALUES (?,?,?)", (digest(token), owner, int(time.time()) + 3600))
        return token

    def login(self, code):
        now = int(time.time())
        window = now // 60
        with self.transaction() as c:
            c.execute("DELETE FROM login_limit WHERE window < ?", (window,))
            c.execute("DELETE FROM invites WHERE expires<=?", (now,))
            c.execute("DELETE FROM sessions WHERE expires<=?", (now,))
            row = c.execute("SELECT attempts FROM login_limit WHERE window=?", (window,)).fetchone()
            if row and row[0] >= 12:
                return None
            c.execute("INSERT INTO login_limit VALUES (?,1) ON CONFLICT(window) DO UPDATE SET attempts=attempts+1", (window,))
            row = c.execute("SELECT owner FROM invites WHERE hash=? AND expires>?", (digest(code), now)).fetchone()
            if not row:
                return None
            c.execute("DELETE FROM invites WHERE hash=?", (digest(code),))
            c.execute("DELETE FROM sessions WHERE expires<=? OR owner=?", (now, row[0]))
            token = secrets.token_urlsafe(32)
            c.execute("INSERT INTO sessions VALUES (?,?,?)", (digest(token), row[0], now+3600))
            return token

    def owner(self, token):
        if not token or len(token) != 43:
            return None
        with self.transaction() as c:
            row = c.execute("SELECT owner FROM sessions WHERE hash=? AND expires>?", (digest(token), int(time.time()))).fetchone()
            return row[0] if row else None

    def logout(self, token):
        with self.transaction() as c:
            c.execute("DELETE FROM sessions WHERE hash=?", (digest(token),))

    def revoke(self, owner):
        with self.transaction() as c:
            c.execute("DELETE FROM invites WHERE owner=?", (owner,))
            c.execute("DELETE FROM sessions WHERE owner=?", (owner,))

    def reserve(self, owner, ident, global_cap, user_cap, *, session_token=None):
        day = int(time.time()) // 86400
        with self.transaction() as c:
            if session_token is not None:
                valid = c.execute("SELECT 1 FROM sessions WHERE hash=? AND owner=? AND expires>?",
                                  (digest(session_token), owner, int(time.time()))).fetchone()
                if not valid:
                    return "unauthorized", False
            row = c.execute("SELECT status FROM runs WHERE owner=? AND id=?", (owner, ident)).fetchone()
            if row:
                return row[0], False
            if c.execute("SELECT 1 FROM runs WHERE status IN ('reserved','running','cleanup_required')").fetchone():
                return "busy", False
            if (c.execute("SELECT count(*) FROM runs WHERE day=?", (day,)).fetchone()[0] >= global_cap
                or c.execute("SELECT count(*) FROM runs WHERE day=? AND owner=?", (day, owner)).fetchone()[0] >= user_cap):
                return "quota", False
            c.execute("INSERT INTO runs VALUES (?,?,?,'reserved',NULL)", (owner, ident, day))
            return "reserved", True

    def update(self, owner, ident, status, session_id=None):
        with self.transaction() as c:
            c.execute("UPDATE runs SET status=?, session_id=COALESCE(?,session_id) WHERE owner=? AND id=?",
                      (status, session_id, owner, ident))

    def status(self, owner, ident):
        with self.transaction() as c:
            row = c.execute("SELECT status FROM runs WHERE owner=? AND id=?", (owner, ident)).fetchone()
            return row[0] if row else None

    def reserve_tutor(self, owner, ident, session_token, global_cap, user_cap):
        """Count each attempted request durably, including timeout/failed responses."""
        now = int(time.time())
        day = now // 86400
        with self.transaction() as con:
            if not con.execute("SELECT 1 FROM sessions WHERE hash=? AND owner=? AND expires>?",
                               (digest(session_token), owner, now)).fetchone():
                return "unauthorized"
            if con.execute("SELECT 1 FROM tutor_attempts WHERE owner=? AND id=?",
                           (owner, ident)).fetchone():
                return "duplicate"
            if (con.execute("SELECT count(*) FROM tutor_attempts WHERE day=?", (day,)).fetchone()[0] >= global_cap
                    or con.execute("SELECT count(*) FROM tutor_attempts WHERE day=? AND owner=?",
                                   (day, owner)).fetchone()[0] >= user_cap):
                return "quota"
            con.execute("INSERT INTO tutor_attempts VALUES (?,?,?)", (owner, ident, day))
            return "reserved"

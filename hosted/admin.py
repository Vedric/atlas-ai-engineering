"""Operator CLI. Never send invitations through URLs or logs."""
import argparse
import os
import re

from .storage import Store


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["invite", "revoke", "pending", "reconcile"])
    parser.add_argument("owner", nargs="?")
    parser.add_argument("--run-id")
    parser.add_argument("--confirmed-no-active-session", action="store_true")
    args = parser.parse_args()
    store = Store(os.environ.get("ATLAS_DB", "hosted/state/atlas.sqlite3"))
    if args.action == "pending":
        with store.transaction() as con:
            for row in con.execute("SELECT owner,id,status,session_id FROM runs WHERE status IN ('reserved','running','cleanup_required')"):
                print(*row)
        return
    if not args.owner or not re.fullmatch(r"[A-Za-z0-9_-]{1,48}", args.owner):
        parser.error("Provide a short, pseudonymous owner identifier.")
    if args.action == "invite":
        print(store.invite(args.owner))
    elif args.action == "revoke":
        store.revoke(args.owner)
    else:
        if not args.run_id or not args.confirmed_no_active_session:
            parser.error("Stop the service and verify no session is active first.")
        with store.transaction() as con:
            row = con.execute("UPDATE runs SET status='reconciled' WHERE owner=? AND id=? AND status IN ('reserved','running','cleanup_required')", (args.owner, args.run_id))
            if row.rowcount != 1:
                parser.error("No pending run matches.")
        print("Reconciled; quota still consumed.")


if __name__ == "__main__":
    main()

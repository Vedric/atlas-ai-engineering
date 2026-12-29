"""Single-node private pilot. Cloud execution disabled unless explicitly enabled."""
import json
import os
import re
from collections import OrderedDict
from pathlib import Path
from threading import Lock
from urllib.parse import urlsplit

from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from starlette.concurrency import run_in_threadpool

from .lesson import STARTER
from .provider import CleanupRequired, ProviderError, from_env
from .storage import Store
from . import tutor as tutoring

STATIC = Path(__file__).parent / "static"
COOKIE = "__Host-atlas-lab"


def create_app(store, origin, provider=None, *, local=False, global_cap=1, user_cap=1,
               tutor=None, tutor_global_cap=5, tutor_user_cap=2):
    url = urlsplit(origin)
    if (url.path or url.query or url.fragment or not url.hostname or url.username
            or url.password or (local and (url.scheme != "http" or url.hostname != "127.0.0.1"))
            or (not local and url.scheme != "https")
            or not 1 <= user_cap <= global_cap <= 20
            or not 1 <= tutor_user_cap <= tutor_global_cap <= 20):
        raise ValueError("Invalid origin or quotas")
    cookie = "atlas-local-lab" if local else COOKIE
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
    outputs = OrderedDict()
    output_lock = Lock()
    tutor_lock = Lock()

    @app.middleware("http")
    async def guard(request, call_next):
        if request.headers.get("host") != url.netloc:
            response = JSONResponse({"detail": "host"}, 400)
        elif request.method not in ("GET", "HEAD") and request.headers.get("origin") != origin:
            response = JSONResponse({"detail": "origin"}, 403)
        else:
            response = await call_next(request)
        response.headers.update({
            "Cache-Control": "no-store",
            "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
            "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
            "X-Frame-Options": "DENY",
        })
        if not local:
            response.headers["Strict-Transport-Security"] = "max-age=31536000"
        return response

    async def body(request, max_size=48_000):
        if request.headers.get("content-type", "").split(";")[0] != "application/json":
            raise HTTPException(415, "json_required")
        data = bytearray()
        async for part in request.stream():
            if len(data) + len(part) > max_size:
                raise HTTPException(413, "body_limit")
            data.extend(part)
        try:
            obj = json.loads(data)
            if not isinstance(obj, dict):
                raise ValueError()
            return obj
        except (ValueError, UnicodeError, RecursionError):
            raise HTTPException(400, "invalid_json") from None

    def owner(request):
        identity = store.owner(request.cookies.get(cookie))
        if not identity:
            raise HTTPException(401, "session_required")
        return identity

    def run_result(identity, ident, status):
        with output_lock:
            result = outputs.get((identity, ident), {})
        return {"id": ident, "status": status, **result}

    @app.get("/")
    def index():
        return FileResponse(STATIC / "index.html")

    @app.get("/assets/{name}")
    def assets(name: str):
        if name not in ("app.js", "style.css"):
            raise HTTPException(404)
        return FileResponse(STATIC / name)

    @app.post("/api/login")
    async def login(request: Request):
        obj = await body(request, 1024)
        code = obj.get("code")
        if not isinstance(code, str) or not re.fullmatch(r"[A-Za-z0-9_-]{43}", code):
            raise HTTPException(401, "invalid_invite")
        token = await run_in_threadpool(store.login, code)
        if not token:
            raise HTTPException(401, "invalid_invite")
        response = JSONResponse({"authenticated": True})
        response.set_cookie(cookie, token, max_age=3600, httponly=True,
                            secure=not local, samesite="strict", path="/")
        return response

    @app.post("/api/logout")
    def logout(request: Request):
        token = request.cookies.get(cookie, "")
        if len(token) == 43:
            store.logout(token)
        response = JSONResponse({"authenticated": False})
        response.delete_cookie(cookie, path="/", httponly=True, secure=not local, samesite="strict")
        return response

    @app.get("/api/session")
    def session(request: Request):
        owner(request)
        return {"enabled": provider is not None, "daily_limit": user_cap, "files": STARTER,
                "tutor_models": tutor.available() if tutor else [], "tutor_daily_limit": tutor_user_cap}

    def execute(identity, ident, files, mode, token):
        status, fresh = store.reserve(identity, ident, global_cap, user_cap, session_token=token)
        if status == "unauthorized":
            raise HTTPException(401, "session_required")
        if not fresh:
            return run_result(identity, ident, status)
        try:
            result = provider.execute(files, mode, lambda sid: store.update(identity, ident, "running", sid))
            result_status = "completed"
            with output_lock:
                outputs[(identity, ident)] = {"output": result.output, "exit_code": result.exit_code}
                while len(outputs) > 40:
                    outputs.popitem(last=False)
        except CleanupRequired:
            result_status = "cleanup_required"
        except ProviderError:
            result_status = "failed"
        except Exception:
            # Unknown exceptions are fail-closed, not a license to start another VM.
            result_status = "cleanup_required"
        store.update(identity, ident, result_status)
        return run_result(identity, ident, result_status)

    @app.post("/api/runs")
    async def run(request: Request):
        identity = await run_in_threadpool(owner, request)
        if provider is None:
            raise HTTPException(503, "cloud_disabled")
        obj = await body(request)
        ident, files, mode = obj.get("id"), obj.get("files"), obj.get("mode")
        if (not isinstance(ident, str) or not re.fullmatch(r"[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}", ident)
            or mode not in ("run", "test", "assess") or not isinstance(files, dict) or set(files) != set(STARTER)):
            raise HTTPException(400, "invalid_run")
        try:
            if any(not isinstance(v, str) or "\x00" in v or len(v.encode("utf-8")) > 8192 for v in files.values()):
                raise ValueError()
        except (ValueError, UnicodeError):
            raise HTTPException(400, "invalid_source") from None
        return await run_in_threadpool(execute, identity, ident, files, mode, request.cookies.get(cookie, ""))

    def tutor_answer(identity, token, obj):
        # One in-flight tutor call per pilot. No code, free-form prompt or user identity leaves Atlas.
        if not tutor_lock.acquire(blocking=False):
            raise HTTPException(429, "tutor_busy")
        try:
            status = store.reserve_tutor(identity, obj["id"], token, tutor_global_cap, tutor_user_cap)
            if status != "reserved":
                raise HTTPException({"unauthorized": 401, "duplicate": 409, "quota": 429}[status],
                                    "tutor_" + status)
            try:
                text = tutor.answer(obj["model"], obj["topic"], obj["language"])
            except tutoring.TutorError:
                raise HTTPException(502, "tutor_unavailable") from None
            return {"model": obj["model"], "answer": text}
        finally:
            tutor_lock.release()

    @app.post("/api/tutor")
    async def tutor_request(request: Request):
        identity = await run_in_threadpool(owner, request)
        if tutor is None:
            raise HTTPException(503, "tutor_disabled")
        obj = await body(request, 1024)
        if (set(obj) != {"id", "model", "topic", "language", "consent"}
                or any(not isinstance(obj[k], str) for k in ("id", "model", "topic", "language"))
                or obj["consent"] is not True
                or not re.fullmatch(r"[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}", obj["id"])
                or obj["model"] not in tutor.models or obj["topic"] not in tutoring.TOPICS
                or obj["language"] not in ("fr", "en")):
            raise HTTPException(400, "invalid_tutor_request")
        return await run_in_threadpool(tutor_answer, identity, request.cookies.get(cookie, ""), obj)

    @app.get("/api/runs/{ident}")
    def status(ident: str, request: Request):
        identity = owner(request)
        if len(ident) != 36:
            raise HTTPException(404)
        current = store.status(identity, ident)
        if current is None:
            raise HTTPException(404)
        return run_result(identity, ident, current)

    return app


def factory():
    env = os.environ
    local = env.get("ATLAS_LOCAL") == "1"
    enabled = env.get("ATLAS_ENABLE_CLOUD") == "1"
    tutor_enabled = env.get("ATLAS_ENABLE_TUTOR") == "1"
    if local and (enabled or tutor_enabled):
        raise ValueError("Cloud execution requires HTTPS mode")
    return create_app(Store(env.get("ATLAS_DB", "hosted/state/atlas.sqlite3")),
                     env.get("ATLAS_ORIGIN", "http://127.0.0.1:8765"),
                     from_env(env) if enabled else None, local=local,
                     global_cap=int(env.get("ATLAS_GLOBAL_DAILY_LIMIT", "1")),
                     user_cap=int(env.get("ATLAS_USER_DAILY_LIMIT", "1")),
                     tutor=tutoring.from_env(env) if tutor_enabled else None,
                     tutor_global_cap=int(env.get("ATLAS_TUTOR_GLOBAL_DAILY_LIMIT", "5")),
                     tutor_user_cap=int(env.get("ATLAS_TUTOR_USER_DAILY_LIMIT", "2")))

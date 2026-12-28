import concurrent.futures
import json
import subprocess
import sys
import tempfile
import unittest
import uuid
from pathlib import Path
from unittest.mock import Mock

from fastapi.testclient import TestClient
from hosted.app import create_app
from hosted.lesson import STARTER, SOLUTION, checks_source
from hosted.provider import AgentCore, CleanupRequired, ProviderError, Result, extract
from hosted.storage import Store

ORIGIN = "https://labs.example.test"
ACCOUNT = "123456789012"
INTERPRETER = "AtlasLab-0123456789"


def ident():
    return str(uuid.uuid4())


class TestAPI(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.store = Store(Path(self.temp.name) / "db.sqlite")
        self.provider = Mock()
        self.provider.execute.return_value = Result("<script>bad</script>", 0)
        self.app = create_app(self.store, ORIGIN, self.provider)
        self.client = TestClient(self.app, base_url=ORIGIN, headers={"Origin": ORIGIN})
        self.code = self.store.invite("owner1")
        self.assertEqual(self.client.post("/api/login", json={"code": self.code}).status_code, 200)

    def launch(self, client=None, **changes):
        return (client or self.client).post("/api/runs", json={"id": ident(), "files": STARTER, "mode":"test"} | changes)

    def test_cookie_and_single_use(self):
        other = TestClient(self.app, base_url=ORIGIN, headers={"Origin":ORIGIN})
        self.assertEqual(other.post("/api/login", json={"code": self.code}).status_code, 401)
        self.assertEqual(other.get("/api/session").status_code, 401)
        r = other.post("/api/login", json={"code": self.store.invite("owner2")})
        cookie = r.headers["set-cookie"]
        for flag in ("__Host-atlas-lab", "HttpOnly", "Secure", "SameSite=strict", "Max-Age=3600"):
            self.assertIn(flag.lower(), cookie.lower())

    def test_csrf_and_host(self):
        self.assertEqual(self.client.post("/api/runs", json={}, headers={"Origin":"https://evil.test"}).status_code, 403)
        self.assertEqual(self.client.get("/", headers={"Host":"evil.test"}).status_code, 400)
        self.provider.execute.assert_not_called()

    def test_run_and_idempotency(self):
        run_id = ident()
        first = self.launch(id=run_id).json()
        self.assertEqual(first["status"], "completed")
        self.assertEqual(first["exit_code"], 0)
        self.assertEqual(self.launch(id=run_id).json(), first)
        self.assertEqual(self.client.get("/api/runs/"+run_id).json(), first)
        self.assertEqual(self.launch().json()["status"], "quota")
        self.provider.execute.assert_called_once()

    def test_run_owner_scope(self):
        run_id = ident()
        self.launch(id=run_id)
        other = TestClient(self.app, base_url=ORIGIN, headers={"Origin":ORIGIN})
        other.post("/api/login", json={"code": self.store.invite("owner2")})
        self.assertEqual(other.get("/api/runs/"+run_id).status_code, 404)
        self.assertEqual(self.launch(other).json()["status"], "quota")

    def test_validation(self):
        for files in [STARTER | {"../x":"x"}, STARTER | {"main.py":"x"*8193}, STARTER | {"main.py":1}, {"main.py":"a"}]:
            self.assertEqual(self.launch(files=files).status_code, 400)
        self.assertEqual(self.launch(mode="shell").status_code, 400)
        self.assertEqual(self.launch(id="bad").status_code, 400)
        self.assertEqual(self.client.post("/api/runs", content=b"x"*48001, headers={"Content-Type":"application/json"}).status_code, 413)
        self.provider.execute.assert_not_called()

    def test_cleanup_blocks_other_runs_after_restart(self):
        self.provider.execute.side_effect = CleanupRequired()
        self.assertEqual(self.launch().json()["status"], "cleanup_required")
        second = create_app(self.store, ORIGIN, self.provider, global_cap=4, user_cap=4)
        other = TestClient(second, base_url=ORIGIN, headers={"Origin":ORIGIN}, cookies=dict(self.client.cookies))
        self.assertEqual(self.launch(other).json()["status"], "busy")
        self.provider.execute.assert_called_once()

    def test_disabled_no_dispatch(self):
        app = create_app(self.store, ORIGIN)
        other = TestClient(app, base_url=ORIGIN, headers={"Origin":ORIGIN}, cookies=dict(self.client.cookies))
        self.assertFalse(other.get("/api/session").json()["enabled"])
        self.assertEqual(self.launch(other).status_code, 503)

    def test_logout_and_revocation(self):
        self.client.post("/api/logout", json={})
        self.assertEqual(self.client.get("/api/session").status_code, 401)
        self.client.post("/api/login", json={"code":self.store.invite("owner1")})
        self.store.revoke("owner1")
        self.assertEqual(self.client.get("/api/session").status_code, 401)

    def test_atomic_concurrency(self):
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            outcomes = list(pool.map(lambda i: self.store.reserve("other"+str(i), ident(), 20, 20), range(12)))
        self.assertEqual(sum(fresh for _, fresh in outcomes), 1)

    def test_headers(self):
        r=self.client.get("/")
        self.assertEqual(r.headers["cache-control"],"no-store")
        self.assertIn("frame-ancestors 'none'",r.headers["content-security-policy"])
        self.assertEqual(self.client.get("/assets/../admin.py").status_code,404)

    def test_revocation_between_auth_and_reservation(self):
        token = self.client.cookies.get("__Host-atlas-lab")
        self.store.revoke("owner1")
        self.assertEqual(self.store.reserve("owner1", ident(), 1, 1, session_token=token), ("unauthorized", False))

    def test_expiry(self):
        with self.store.transaction() as con:
            con.execute("UPDATE sessions SET expires=0")
        self.assertEqual(self.client.get("/api/session").status_code,401)


class TestProvider(unittest.TestCase):
    def setUp(self):
        self.client, self.control, self.identity = Mock(), Mock(), Mock()
        self.adapter = AgentCore(self.client,self.control,self.identity,ACCOUNT,"AtlasRole","us-east-1",INTERPRETER)
        self.control.get_code_interpreter.return_value={"codeInterpreterArn":self.adapter.arn,
            "status":"READY","networkConfiguration":{"networkMode":"SANDBOX"}}
        self.identity.get_caller_identity.return_value={"Account":ACCOUNT,"Arn":f"arn:aws:sts::{ACCOUNT}:assumed-role/AtlasRole/session"}
        self.client.start_code_interpreter_session.return_value={"sessionId":"synthetic-session"}
        self.client.invoke_code_interpreter.side_effect=[
            {"stream":[{"result":{"structuredContent":{}}}]},
            {"stream":[{"result":{"structuredContent":{"stdout":"24/24","stderr":"","exitCode":0}}}]}]
        self.remember=Mock()

    def test_happy_path(self):
        result=self.adapter.execute(SOLUTION,"test",self.remember)
        self.assertEqual(result,Result("24/24",0))
        self.remember.assert_called_once_with("synthetic-session")
        self.client.stop_code_interpreter_session.assert_called_once()
        self.assertEqual(self.client.start_code_interpreter_session.call_args.kwargs["sessionTimeoutSeconds"],60)
        calls=self.client.invoke_code_interpreter.call_args_list
        self.assertEqual(calls[0].kwargs["name"],"writeFiles")
        self.assertEqual({f["path"] for f in calls[0].kwargs["arguments"]["content"]}, set(STARTER)|{"atlas_tests.py"})
        self.assertEqual(calls[1].kwargs["arguments"],{"command":"python -B atlas_tests.py"})

    def test_provider_rejects_unexpected_files_and_modes(self):
        for files, mode in [(STARTER | {"../unexpected.py":"x"}, "run"), (STARTER, "shell")]:
            with self.assertRaises(ProviderError):
                self.adapter.execute(files, mode, self.remember)
        self.client.start_code_interpreter_session.assert_not_called()

    def test_preflight_bad_network(self):
        self.control.get_code_interpreter.return_value["networkConfiguration"]["networkMode"]="PUBLIC"
        with self.assertRaises(ProviderError): self.adapter.execute(STARTER,"run",self.remember)
        self.client.start_code_interpreter_session.assert_not_called()

    def test_preflight_role(self):
        self.control.get_code_interpreter.return_value["executionRoleArn"]="unexpected"
        with self.assertRaises(ProviderError): self.adapter.execute(STARTER,"run",self.remember)
        self.client.start_code_interpreter_session.assert_not_called()

    def test_start_uncertain(self):
        self.client.start_code_interpreter_session.side_effect=TimeoutError()
        with self.assertRaises(CleanupRequired): self.adapter.execute(STARTER,"run",self.remember)

    def test_stop_uncertain(self):
        self.client.stop_code_interpreter_session.side_effect=TimeoutError()
        with self.assertRaises(CleanupRequired): self.adapter.execute(STARTER,"run",self.remember)

    def test_tool_failure_cleanup(self):
        self.client.invoke_code_interpreter.side_effect=TimeoutError()
        with self.assertRaises(ProviderError): self.adapter.execute(STARTER,"run",self.remember)
        self.client.stop_code_interpreter_session.assert_called_once()

    def test_output_limits(self):
        for stream in [[{"result":{"structuredContent":{"stdout":"x"*16385,"exitCode":0}}}], [], [{"result":{"isError":True}}], [{"result":{"structuredContent":{"stdout":"x"}}}]]:
            with self.assertRaises(ProviderError): extract({"stream":stream},command=True)


class TestTrustedPython(unittest.TestCase):
    def test_trusted_fixture_only(self):
        with tempfile.TemporaryDirectory() as d:
            for fixture, want in [(STARTER,False),(SOLUTION,True)]:
                for name, source in fixture.items():
                    Path(d,name).write_text(source)
                Path(d,"atlas_tests.py").write_text(checks_source())
                result=subprocess.run([sys.executable,"-B","atlas_tests.py"],cwd=d,capture_output=True,text=True,timeout=3)
                self.assertEqual(result.returncode==0,want)
                print("Corrected" if want else "Starter",result.stdout.splitlines()[-1])

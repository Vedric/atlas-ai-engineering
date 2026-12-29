import concurrent.futures
import json
import subprocess
import sys
import tempfile
import unittest
import uuid
from pathlib import Path
from unittest.mock import Mock, patch

import httpx
from fastapi.testclient import TestClient

from hosted.app import create_app
from hosted.assessment import Assessment
from hosted.lesson import STARTER, SOLUTION
from hosted.storage import Store
from hosted.tutor import Tutor, TutorError

ORIGIN = "https://labs.example.test"


def make_tutor(handler):
    return Tutor("https://gateway.example.test/v1", "synthetic-token", {"claude": "atlas-claude"},
                 transport=httpx.MockTransport(handler))


def good(request):
    return httpx.Response(200, json={"choices": [{"message": {"content": "Synthetic hint"}}]})


class AssessmentTests(unittest.TestCase):
    def test_seed_variation(self):
        self.assertNotEqual(Assessment(12).source(), Assessment(13).source())

    def test_real_trusted_fixtures(self):
        evaluation = Assessment(41)
        with tempfile.TemporaryDirectory() as d:
            for files, correct in ((STARTER, False), (SOLUTION, True)):
                for name, source in files.items():
                    Path(d, name).write_text(source)
                Path(d, "atlas_assessment.py").write_text(evaluation.source())
                result = subprocess.run([sys.executable, "-B", "atlas_assessment.py"], cwd=d,
                                        capture_output=True, text=True, timeout=3)
                grade = evaluation.grade(result.stdout, result.returncode)
                self.assertTrue(grade["valid"])
                self.assertEqual(grade["passed"] == 24, correct)
                self.assertEqual(sum(v["total"] for v in grade["skills"].values()), 24)

    def test_bad_output(self):
        a = Assessment(41)
        for stdout, code in (("24/24", 0), ("[]", 0), ("[]", 1), ("null", 0),
                             (json.dumps([r[2] for r in a.rows]), 1)):
            self.assertFalse(a.grade(stdout, code)["valid"])
        self.assertEqual(a.grade(json.dumps([[True]] * 24), 0)["passed"], 0)

    def test_cloud_adapter_assess(self):
        from hosted.tests.test_pilot import TestProvider
        test = TestProvider("test_happy_path")
        test.setUp()
        test.client.invoke_code_interpreter.side_effect = [
            {"stream": [{"result": {"structuredContent": {}}}]},
            {"stream": [{"result": {"structuredContent": {"stdout":
                json.dumps([r[2] for r in Assessment(41).rows]), "stderr": "", "exitCode": 0}}}]}]
        with patch("hosted.provider.Assessment", lambda: Assessment(41)):
            result = test.adapter.execute(SOLUTION, "assess", test.remember)
        self.assertEqual(result.assessment["passed"], 24)
        self.assertEqual(result.output, "")
        calls = test.client.invoke_code_interpreter.call_args_list
        self.assertEqual(calls[1].kwargs["arguments"], {"command": "python -B atlas_assessment.py"})
        self.assertEqual({f["path"] for f in calls[0].kwargs["arguments"]["content"]},
                         set(STARTER) | {"atlas_assessment.py"})
        test.client.stop_code_interpreter_session.assert_called_once()


class TutorTests(unittest.TestCase):
    def test_fixed_request(self):
        seen = []
        def handler(request):
            seen.append(request)
            return good(request)
        tutor = make_tutor(handler)
        self.assertEqual(tutor.answer("claude", "ranking", "fr"), "Synthetic hint")
        request = seen[0]
        self.assertEqual(str(request.url), "https://gateway.example.test/v1/chat/completions")
        self.assertEqual(request.headers["Authorization"], "Bearer synthetic-token")
        data = json.loads(request.content)
        self.assertEqual(data["model"], "atlas-claude")
        self.assertFalse(data["stream"])
        self.assertEqual(data["max_tokens"], 400)
        self.assertEqual(set(data), {"model", "messages", "max_tokens", "stream"})
        self.assertIn("French", data["messages"][1]["content"])

    def test_invalid_models_topics_and_urls(self):
        tutor = make_tutor(good)
        for choice in [("openai","access","fr"), ("claude","free text","fr"), ("claude","access","es")]:
            with self.assertRaises(TutorError):
                tutor.answer(*choice)
        for url in ["http://gateway.example.test", "https://user:pw@gateway.example.test",
                    "https://gateway.example.test/other", "https://gateway.example.test?secret=1"]:
            with self.assertRaises(ValueError):
                Tutor(url, "synthetic", {"claude": "atlas-claude"})

    def test_fails_closed(self):
        for response in (
            httpx.Response(302, headers={"location": "https://other.example.test"}),
            httpx.Response(429, json={"secret":"must not leak"}),
            httpx.Response(200, text="not JSON"),
            httpx.Response(200, json={"choices":[{"message":{"content":"x","tool_calls":[{}]}}]}),
            httpx.Response(200, json={"choices":[{"message":{"content":"x"*40000}}]}),
            httpx.Response(200, json={"choices":[{"message":{"content":[]}}]}),
        ):
            with self.subTest(status=response.status_code):
                t = make_tutor(lambda _: response)
                with self.assertRaises(TutorError):
                    t.answer("claude", "tests", "en")


class TutorAPITests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.store = Store(Path(self.temp.name, "db"))
        self.tutor = Mock()
        self.tutor.available.return_value = [{"id":"claude","label":"Claude"}]
        self.tutor.models = {"claude": "atlas-claude"}
        self.tutor.answer.return_value = "<script>synthetic</script>"
        self.app = create_app(self.store, ORIGIN, tutor=self.tutor)
        self.client = TestClient(self.app, base_url=ORIGIN, headers={"Origin": ORIGIN})
        self.client.post("/api/login", json={"code": self.store.invite("owner")})
        self.payload = {"id": str(uuid.uuid4()), "model":"claude", "topic":"access",
                        "language":"en", "consent":True}

    def test_auth_csrf_and_allowlist(self):
        guest = TestClient(self.app, base_url=ORIGIN, headers={"Origin": ORIGIN})
        self.assertEqual(guest.post("/api/tutor", json=self.payload).status_code, 401)
        self.assertEqual(self.client.post("/api/tutor", json=self.payload,
                                         headers={"Origin":"https://evil.test"}).status_code, 403)
        for update in ({"consent":False},{"model":"unknown"},{"topic":"arbitrary"},
                       {"code":"PRIVATE"},{"language":"xx"},{"model":[]}, {"id":"bad"}):
            self.assertEqual(self.client.post("/api/tutor", json=self.payload | update).status_code, 400)
        self.tutor.answer.assert_not_called()

    def test_quota_idempotency_and_no_user_data(self):
        self.assertEqual(self.client.get("/api/session").json()["tutor_models"], self.tutor.available())
        r = self.client.post("/api/tutor", json=self.payload)
        self.assertEqual(r.json()["answer"], "<script>synthetic</script>")
        self.tutor.answer.assert_called_once_with("claude", "access", "en")
        self.assertEqual(self.client.post("/api/tutor", json=self.payload).status_code, 409)
        self.assertEqual(self.client.post("/api/tutor", json=self.payload | {"id":str(uuid.uuid4())}).status_code, 200)
        self.assertEqual(self.client.post("/api/tutor", json=self.payload | {"id":str(uuid.uuid4())}).status_code, 429)

    def test_failed_attempt_counted(self):
        self.tutor.answer.side_effect = TutorError("secret not exposed")
        r = self.client.post("/api/tutor", json=self.payload)
        self.assertEqual(r.status_code, 502)
        self.assertNotIn("secret", r.text)
        self.assertEqual(self.client.post("/api/tutor", json=self.payload).status_code, 409)

    def test_disabled_default(self):
        app = create_app(self.store, ORIGIN)
        other = TestClient(app, base_url=ORIGIN, headers={"Origin":ORIGIN}, cookies=dict(self.client.cookies))
        self.assertEqual(other.get("/api/session").json()["tutor_models"], [])
        self.assertEqual(other.post("/api/tutor", json=self.payload).status_code, 503)

    def test_concurrent_quota(self):
        token = self.client.cookies.get("__Host-atlas-lab")
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
            outcomes = list(pool.map(lambda _: self.store.reserve_tutor("owner",str(uuid.uuid4()),token,20,2), range(12)))
        self.assertEqual(outcomes.count("reserved"), 2)

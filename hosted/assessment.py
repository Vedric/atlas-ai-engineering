"""Server-owned expected outputs; the sandbox only receives synthetic inputs."""
import json
import secrets

from .lesson import cases


class Assessment:
    def __init__(self, seed=None):
        self.rows = list(cases(seed if seed is not None else secrets.randbits(64)))

    def source(self):
        inputs = [args for _, args, _ in self.rows]
        return """import json
from service import retrieve
inputs = %r
results = []
for args in inputs:
    try:
        results.append(retrieve(*args))
    except Exception:
        results.append(None)
print(json.dumps(results, separators=(",", ":")))
""" % inputs

    def grade(self, output, exit_code):
        # A learner may forge sandbox output. This is pedagogical, not an attestation.
        try:
            actual = json.loads(output) if exit_code == 0 else None
        except (ValueError, RecursionError):
            actual = None
        if not isinstance(actual, list) or len(actual) != len(self.rows):
            return {"valid": False, "passed": 0, "total": len(self.rows), "skills": {}}
        skills = {}
        for (skill, _, expected), value in zip(self.rows, actual):
            valid = isinstance(value, list) and all(type(i) is int for i in value)
            counts = skills.setdefault(skill, {"passed": 0, "total": 0})
            counts["total"] += 1
            counts["passed"] += int(valid and value == expected)
        return {"valid": True, "passed": sum(v["passed"] for v in skills.values()),
                "total": len(self.rows), "skills": skills}

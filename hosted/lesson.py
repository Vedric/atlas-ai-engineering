"""Synthetic RAG lab, deliberately buggy starter and trusted checks."""
import random


STARTER = {
    "access.py": "def visible(tenant, owner, allowed):\n    return allowed\n",
    "ranking.py": "def score(query, terms):\n    return sum(1 for term in query if term in terms)\n",
    "service.py": """from access import visible
from ranking import score

def retrieve(tenant, query, docs, limit):
    hits = []
    for doc_id, owner, allowed, terms in docs:
        if visible(tenant, owner, allowed):
            points = score(query, terms)
            if points > 0:
                hits.append((-points, doc_id))
    hits.sort()
    return [doc_id for _, doc_id in hits[:limit]]
""",
    "main.py": """from service import retrieve

docs = [
    [11, "acme", True, ["refund"]],
    [12, "acme", False, ["refund"]],
    [91, "other", True, ["refund", "policy"]],
]
print(retrieve("acme", ["refund", "policy"], docs, 3))
""",
}
SOLUTION = STARTER | {
    "access.py": "def visible(tenant, owner, allowed):\n    return owner == tenant and allowed\n",
    "ranking.py": "def score(query, terms):\n    return len(set(query) & set(terms))\n",
    "service.py": STARTER["service.py"].replace("    hits = []", "    if limit <= 0:\n        return []\n    hits = []"),
}


def cases(seed):
    rng = random.Random(seed)
    for i in range(24):
        a, b, c, d = rng.sample(range(1, 9999), 4)
        tenant = "team" + str(i)
        docs = [[a, tenant, True, ["a"]], [b, tenant, True, ["b"]],
                [c, "other", True, ["a", "b"]], [d, tenant, False, ["a", "b"]]]
        rng.shuffle(docs)
        query = ["a", "b", "a" if a > b else "b"]
        mode = i % 6
        if mode == 0:
            yield "isolation", [tenant, query, docs, 4], sorted([a, b])
        if mode == 1:
            yield "ranking", [tenant, query, docs, 1], [min(a, b)]
        if mode == 2:
            yield "limit", [tenant, query, docs, -1], []
        if mode == 3:
            yield "revoke", [tenant, ["a"], [[a, tenant, False, ["a"]]], 1], []
        if mode == 4:
            yield "empty", [tenant, [], docs, 3], []
        if mode == 5:
            yield "priority", [tenant, ["b"], docs, 1], [b]



def checks_source():
    rows = list(cases(141))
    return """from service import retrieve
rows = %r
passed = 0
for i, (skill, args, expected) in enumerate(rows, 1):
    try:
        actual = retrieve(*args)
        ok = actual == expected
        print(f"{i:02} {skill}: {'PASS' if ok else 'FAIL'} | expected={expected!r} actual={actual!r}")
        passed += int(ok)
    except Exception as exc:
        print(f"{i:02} {skill}: ERROR ({type(exc).__name__})")
print(f"{passed}/{len(rows)} checks passed")
raise SystemExit(0 if passed == len(rows) else 1)
""" % rows

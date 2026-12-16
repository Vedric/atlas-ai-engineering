"""Refresh a fixed list of upstream releases. No generated prose or third-party code."""
import concurrent.futures
import datetime as dt
import json
from pathlib import Path
import re
import urllib.request

PROJECTS = ["pytorch/pytorch", "huggingface/transformers", "mlflow/mlflow", "qdrant/qdrant", "vllm-project/vllm", "scikit-learn/scikit-learn"]
OUTPUT = Path(__file__).resolve().parents[1] / "docs" / "scripts" / "releases.js"
PREFIX = 'const releases = '

def validate(repo, item):
    tag = item.get("tag_name", "")
    if item.get("prerelease") is not False or item.get("draft") is not False or not re.fullmatch(r"[vV]?\d+(?:\.\d+){1,3}(?:\.post\d+)?", tag):
        raise ValueError(f"{repo}: expected a stable numeric tag")
    date = dt.datetime.fromisoformat(item["published_at"].replace("Z","+00:00"))
    if date > dt.datetime.now(dt.timezone.utc) or date.year < 2010:
        raise ValueError(f"{repo}: publication date out of range")
    if item["html_url"] != f"https://github.com/{repo}/releases/tag/{tag}":
        raise ValueError(f"{repo}: unexpected origin")
    return dict(repo=repo, tag=tag, day=date.date().isoformat())

def get(repo):
    request = urllib.request.Request(f"https://api.github.com/repos/{repo}/releases/latest",headers={"Accept":"application/vnd.github+json","User-Agent":"atlas-ai-engineering"})
    with urllib.request.urlopen(request,timeout=22) as response:
        return validate(repo,json.load(response))

def main():
    before = json.loads(OUTPUT.read_text().removeprefix(PREFIX).rstrip().removesuffix(";")) if OUTPUT.exists() else []
    by_repo = {r["repo"]: r for r in before}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        data = list(pool.map(get,PROJECTS))
    for row in data:
        if row["day"] < by_repo.get(row["repo"],{}).get("day",""):
            raise ValueError("Upstream release date moved backwards. Review before changing.")
    if data != before:
        OUTPUT.write_text(PREFIX + json.dumps(data,indent=2) + ";\n")
    print("New release snapshot" if data!=before else "No release changes")
if __name__=="__main__":
    main()

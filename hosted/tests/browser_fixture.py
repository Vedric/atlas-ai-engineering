"""Local test fixture only, no AWS client. Run with a fresh private directory."""
import os
from pathlib import Path
import uvicorn

from hosted.app import create_app
from hosted.provider import Result
from hosted.storage import Store


class Stub:
    def execute(self, files, mode, remember_session):
        assert files["main.py"] == "print('synthetic')"
        remember_session("synthetic-browser-test")
        return Result("<script>not executable</script>\n24/24 fixture only", 0)


class TutorStub:
    models = {"openai": "synthetic-openai", "claude": "synthetic-claude",
              "gemini": "synthetic-gemini", "local": "synthetic-local"}
    def available(self):
        return [{"id": name, "label": name} for name in self.models]
    def answer(self, model, topic, language):
        return f"{model} / {topic} / {language} | <script>not executable</script>"


if __name__ == "__main__":
    directory = Path(os.environ["ATLAS_BROWSER_TEST_DIR"])
    directory.mkdir(mode=0o700, exist_ok=True)
    store = Store(directory / "browser.sqlite")
    fd = os.open(directory / "invites", os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
    with os.fdopen(fd, "w") as out:
        for size in (320, 390, 768, 1440):
            out.write(f"export INVITE_{size}={store.invite('device'+str(size))}\n")
    app = create_app(store, "http://127.0.0.1:8765", Stub(), local=True, global_cap=4, tutor=TutorStub(), tutor_global_cap=8)
    uvicorn.run(app, host="127.0.0.1", port=8765, access_log=False)

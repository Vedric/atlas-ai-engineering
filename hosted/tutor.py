"""Private, opt-in tutoring through one operator-configured LiteLLM gateway."""
import json
import re
import time
from urllib.parse import urlsplit

import httpx

LABELS = {
    "openai": "OpenAI",
    "claude": "Claude",
    "gemini": "Gemini",
    "local": "Private GPU",
}
TOPICS = {
    "access": "Explain why tenant and permission filters must run before ranking.",
    "ranking": "Explain set intersection, duplicate query terms and stable tie-breaking.",
    "limit": "Explain why zero and negative limits need explicit handling in Python.",
    "tests": "Suggest edge cases for authorization-aware retrieval without giving the full solution.",
}
SYSTEM = (
    "You are Atlas, a technical teaching assistant for a fictional Python RAG lab. "
    "Explain from a simple example to a production implication. Distinguish application "
    "authorization from ranking. Give one hint then one check the learner can perform. "
    "Do not claim to have executed code, inspected a learner submission or verified production security. "
    "No tools, links, credentials, personal data or full solution. Use plain text, no long dashes."
)
MAX_RESPONSE = 32_768


class TutorError(Exception):
    """Safe, generic failure. Never relay provider errors or secrets."""


class Tutor:
    def __init__(self, base_url, key, models, *, transport=None):
        url = urlsplit(base_url)
        if (url.scheme != "https" and not (url.scheme == "http" and url.hostname == "127.0.0.1")
                or not url.hostname or url.username or url.password or url.query or url.fragment
                or url.path not in ("", "/", "/v1", "/v1/")
                or not key or len(key) > 1024 or any(ord(c) < 33 or ord(c) > 126 for c in key)):
            raise ValueError("Invalid tutor gateway configuration")
        if (not models or not set(models) <= set(LABELS)
                or any(not isinstance(v, str) or not re.fullmatch(r"[A-Za-z0-9._:/-]{1,100}", v)
                       for v in models.values())):
            raise ValueError("Invalid tutor model allowlist")
        self.endpoint = f"{url.scheme}://{url.netloc}/v1/chat/completions"
        self.key = key
        self.models = dict(models)
        self.transport = transport

    def available(self):
        return [{"id": name, "label": LABELS[name]} for name in LABELS if name in self.models]

    def answer(self, model, topic, language):
        if model not in self.models or topic not in TOPICS or language not in ("fr", "en"):
            raise TutorError("invalid tutoring selection")
        lang = "French (retain English technical terms)" if language == "fr" else "English"
        payload = {
            "model": self.models[model],
            "messages": [
                {"role": "system", "content": SYSTEM},
                {"role": "user", "content": f"Reply in {lang}. {TOPICS[topic]}"},
            ],
            "max_tokens": 400,
            "stream": False,
        }
        try:
            deadline = time.monotonic() + 20
            with httpx.Client(timeout=httpx.Timeout(12, connect=3), trust_env=False,
                              follow_redirects=False, transport=self.transport) as client:
                with client.stream("POST", self.endpoint, json=payload,
                                   headers={"Authorization": f"Bearer {self.key}",
                                            "Accept": "application/json", "Accept-Encoding": "identity"}) as response:
                    response.raise_for_status()
                    if (response.headers.get("content-type", "").split(";")[0] != "application/json"
                            or response.headers.get("content-encoding", "identity") != "identity"):
                        raise TutorError("invalid gateway response")
                    data = bytearray()
                    for chunk in response.iter_bytes(chunk_size=4096):
                        if len(data) + len(chunk) > MAX_RESPONSE or time.monotonic() > deadline:
                            raise TutorError("gateway response limit")
                        data.extend(chunk)
            obj = json.loads(data)
            choice = obj["choices"][0]
            text = choice["message"]["content"]
            if (choice["message"].get("tool_calls") or not isinstance(text, str)
                    or not text.strip() or len(text.encode("utf-8")) > 8192):
                raise TutorError("invalid tutor answer")
            return text.strip()
        except (httpx.HTTPError, ValueError, UnicodeError, KeyError, TypeError, IndexError, AttributeError, RecursionError):
            raise TutorError("gateway unavailable") from None


def from_env(env):
    models = {name: env[f"ATLAS_TUTOR_MODEL_{name.upper()}"] for name in LABELS
              if env.get(f"ATLAS_TUTOR_MODEL_{name.upper()}")}
    return Tutor(env["ATLAS_TUTOR_GATEWAY"], env["ATLAS_TUTOR_KEY"], models)

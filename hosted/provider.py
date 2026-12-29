"""AgentCore adapter. No local execution of learner code."""
import re
import uuid
from dataclasses import dataclass

from .lesson import STARTER, checks_source
from .assessment import Assessment

LIMIT = 16_384


@dataclass(frozen=True)
class Result:
    output: str
    exit_code: int
    assessment: dict | None = None


class ProviderError(Exception):
    """Cloud request failed, no known active session."""


class CleanupRequired(Exception):
    """Start/stop outcome uncertain. Block further executions."""


def extract(response, *, command):
    # Treat remote output as untrusted text; never interpret it as instructions.
    stream = response["stream"]
    chunks = []
    size = 0
    code = None
    count = 0
    try:
        for event in stream:
            count += 1
            if count > 64:
                raise ProviderError("event limit")
            result = event.get("result")
            if not isinstance(result, dict) or result.get("isError"):
                raise ProviderError("tool failure")
            data = result.get("structuredContent", {})
            if not isinstance(data, dict):
                raise ProviderError("invalid result")
            if command:
                for key in ("stdout", "stderr"):
                    value = data.get(key, "")
                    if not isinstance(value, str):
                        raise ProviderError("invalid output")
                    size += len(value.encode("utf-8"))
                    if size > LIMIT:
                        raise ProviderError("output limit")
                    chunks.append(value)
                if "exitCode" in data:
                    code = data["exitCode"]
                    if type(code) is not int:
                        raise ProviderError("invalid exit code")
        if not count or (command and code is None):
            raise ProviderError("incomplete stream")
        return Result("".join(chunks), code if command else 0)
    finally:
        if hasattr(stream, "close"):
            stream.close()


class AgentCore:
    def __init__(self, client, control, identity, account, role, region, interpreter):
        self.client, self.control, self.identity = client, control, identity
        if not re.fullmatch(r"[0-9]{12}", account) or not re.fullmatch(r"[a-z]{2}-[a-z]+-[0-9]", region):
            raise ValueError("Invalid account or region")
        if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]{0,47}-[A-Za-z0-9]{10}", interpreter):
            raise ValueError("A dedicated custom interpreter is required")
        self.account, self.role, self.interpreter = account, role, interpreter
        self.arn = f"arn:aws:bedrock-agentcore:{region}:{account}:code-interpreter-custom/{interpreter}"

    def verify(self):
        ident = self.identity.get_caller_identity()
        prefix = f"arn:aws:sts::{self.account}:assumed-role/{self.role}/"
        if ident.get("Account") != self.account or not ident.get("Arn", "").startswith(prefix):
            raise ProviderError("dedicated role required")
        info = self.control.get_code_interpreter(codeInterpreterId=self.interpreter)
        if (info.get("codeInterpreterArn") != self.arn
                or info.get("status") != "READY"
                or info.get("networkConfiguration", {}).get("networkMode") != "SANDBOX"
                or info.get("executionRoleArn") or info.get("filesystemConfigurations")
                or info.get("certificates")):
            raise ProviderError("interpreter configuration rejected")

    def execute(self, files, mode, remember_session):
        if mode not in ("run", "test", "assess") or set(files) != set(STARTER):
            raise ProviderError("invalid input")
        try:
            self.verify()
        except Exception:
            raise ProviderError("preflight failed") from None
        try:
            started = self.client.start_code_interpreter_session(
                codeInterpreterIdentifier=self.interpreter, name="atlas-private-lab",
                sessionTimeoutSeconds=60, clientToken=str(uuid.uuid4()))
            session_id = started["sessionId"]
            if not isinstance(session_id, str) or not session_id:
                raise ValueError("invalid session")
        except Exception:
            raise CleanupRequired("start outcome uncertain") from None
        session = dict(codeInterpreterIdentifier=self.interpreter, sessionId=session_id)
        try:
            remember_session(session_id)
            source = dict(files)
            assessment = Assessment() if mode == "assess" else None
            if mode == "test":
                source["atlas_tests.py"] = checks_source()
            elif assessment:
                source["atlas_assessment.py"] = assessment.source()
            extract(self.client.invoke_code_interpreter(**session, name="writeFiles",
                arguments={"content": [{"path": p, "text": t} for p, t in source.items()]}), command=False)
            command = {"test": "python -B atlas_tests.py", "run": "python -B main.py",
                       "assess": "python -B atlas_assessment.py"}[mode]
            result = extract(self.client.invoke_code_interpreter(**session, name="executeCommand",
                arguments={"command": command}), command=True)
            if assessment:
                grade = assessment.grade(result.output, result.exit_code)
                return Result("", result.exit_code, grade)
            return result
        except Exception:
            raise ProviderError("execution failed") from None
        finally:
            try:
                self.client.stop_code_interpreter_session(**session, clientToken=str(uuid.uuid4()))
            except Exception:
                raise CleanupRequired("stop outcome uncertain") from None


def from_env(env):
    import boto3
    from botocore.config import Config
    region = env["ATLAS_AWS_REGION"]
    cfg = Config(connect_timeout=4, read_timeout=65, retries={"total_max_attempts": 1},
                 ignore_configured_endpoint_urls=True)
    session = boto3.Session(region_name=region)
    return AgentCore(session.client("bedrock-agentcore", config=cfg),
                     session.client("bedrock-agentcore-control", config=cfg),
                     session.client("sts", config=cfg), env["ATLAS_AWS_ACCOUNT"],
                     env["ATLAS_AWS_ROLE"], region, env["ATLAS_INTERPRETER_ID"])

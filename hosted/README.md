# Atlas Cloud Lab | Private engineering pilot

This is a distinct, invite-only service. It does not replace the public GitHub Pages course, the existing browser coding studio or its service worker. It is not a public release or a certification platform.

## Architecture / Architecture

```text
Browser (FR / EN)       HTTPS reverse proxy (private access)
        |                         |
        +-------------------------+
                                  |
                           FastAPI, one worker
                           /               \
                    SQLite ledger        AWS SDK
                    invitations             |
                    sessions, quotas     AgentCore custom interpreter
                    run state            fresh SANDBOX session / attempt
                                         4 Python files, fixed command
                                         stop in finally / 60 s timeout
```

Arbitrary learner code is never executed by the web server or passed to a host shell. The cloud adapter sends exactly four allowlisted files, plus a trusted pedagogical test file for the check action, to a dedicated custom AgentCore Code Interpreter. The command is selected by the server, not by the learner. The learner can still write arbitrary Python inside that managed sandbox. The existing browser coding studio remains available for unlimited local practice.

## Local preview / Aperçu local (sans AWS)

At the repository root on macOS or Linux:

```sh
python3 -m venv .venv-hosted
source .venv-hosted/bin/activate
python -m pip install -r hosted/requirements.txt
export ATLAS_LOCAL=1
export ATLAS_ORIGIN=http://127.0.0.1:8765
export ATLAS_ENABLE_CLOUD=0
python -m hosted.admin invite pilot
python -m uvicorn hosted.app:factory --factory --host 127.0.0.1 --port 8765 --workers 1 --no-access-log --no-proxy-headers
```

Open http://127.0.0.1:8765 in a local browser. Copy the invitation from the terminal into the form; do not share it. The invite is valid for one hour, redeemed exactly once. A successful login issues a one-hour session. In preview mode the editor is usable but cloud execution is deliberately disabled. No mock result is presented in the application. For real offline execution use the existing coding studio, not this preview.

`python -m hosted.admin revoke pilot` invalidates that identity's sessions and invitations. The server stores hashes of random tokens, not plaintext codes. The local mode uses an explicitly non-Secure loopback-only cookie; never bind this mode to a public interface. The hosted mode requires an HTTPS origin and uses a Secure, HttpOnly, SameSite=Strict, host-only session cookie.

## Hosted deployment: checklist, not provisioned / Déploiement: à valider

- Keep the existing public website and DNS untouched. The first beta should be reachable only via a private network/access policy. Put this service on a separate origin so the course service worker cannot intercept it.
- Run a dedicated non-root service user on a maintained Linux host, on loopback behind a TLS reverse proxy. Restrict ingress, validate the exact Host header, limit request rate and body size (48 KiB is the application maximum), and configure proxy timeouts for the slowest permitted AWS response. Do not log request bodies, cookies or invitations. One node, one worker and persistent private SQLite storage are required. No Redis, Kubernetes or job broker.
- Use an instance role or another approved short-lived AWS identity, never a static AWS key committed to a file. Create a dedicated custom Code Interpreter in SANDBOX mode without an execution role, certificates or filesystem mounts. Grant the dedicated caller only GetCodeInterpreter, StartCodeInterpreterSession, InvokeCodeInterpreter and StopCodeInterpreterSession on the exact interpreter ARN, subject to IAM service authorization validation. The adapter checks the caller account, role and interpreter configuration before every run. Do not attach account-wide permissions or enable PUBLIC/VPC network modes.
- Verify the sandbox behavior, including filesystem isolation, credential absence and restricted egress, with synthetic fixtures in an explicitly authorized live test before opening access. The adapter is tested against a mocked AWS SDK only; no real cloud run or resource creation occurred for this build.
- Confirm AWS pricing, region, account, budget alerts and permitted spend. AWS Budgets is not a hard cap. A 60-second session timeout is a session setting, not a financial guarantee. Additional infrastructure and API charges may apply. Start with one global daily attempt and one attempt per identity; raise only after reviewing real costs and isolation. No retries on uncertain calls.
- Set variables in the private service environment (not in the public repo). Replace placeholders with operator-approved settings:

```sh
ATLAS_LOCAL=0
ATLAS_ORIGIN=https://<private-lab-host>
ATLAS_DB=/var/lib/atlas-lab/atlas.sqlite3
ATLAS_ENABLE_CLOUD=0
ATLAS_GLOBAL_DAILY_LIMIT=1
ATLAS_USER_DAILY_LIMIT=1
ATLAS_AWS_REGION=us-east-1
ATLAS_AWS_ACCOUNT=<account-id>
ATLAS_AWS_ROLE=<dedicated-caller-role>
ATLAS_INTERPRETER_ID=<custom-interpreter-id>
```

Install `hosted/requirements-aws.txt` only for cloud mode. Set `ATLAS_ENABLE_CLOUD=1` only after a separate approval and an IAM/configuration review. Start with the same Uvicorn command as for local preview, behind HTTPS. Use the same DB environment for the admin CLI. Verify the origin and browser cookie through the actual proxy before proceeding.

### Quotas and recovery

The ledger counts attempts by UTC day before dispatch, including failed attempts. It reserves globally at most one active run; unique request UUIDs are scoped to the current identity. Limits default to one per account and one globally per day. Repeating an existing ID does not dispatch another request. A lost response can be checked using the same ID. The browser does not automatically retry. If AWS start/stop is uncertain or the process crashes mid-run, the persistent ledger blocks new work. Do not delete the database to bypass this protection.

1. Stop the service and run `python -m hosted.admin pending`.
2. Verify the target custom interpreter in the AWS console/API, including any unknown session from a timed-out start. Stop any remaining pilot session and confirm none remain active. Keep an audit record. Never stop unrelated sessions.
3. Only then run `python -m hosted.admin reconcile <owner> --run-id <uuid> --confirmed-no-active-session`. The attempt stays counted. Restart the service after review.

Source files and stdout are not written to the ledger. Outputs are bounded and held in process memory (at most 40 results); they are lost on restart. The session ID, opaque run ID, owner and daily counter are durable. The UI stores an opaque run ID in session storage while a result is uncertain; it never stores invitation codes or learner source locally. Code edits are not saved across refresh. Code and output sent to AWS may be retained by AWS according to the service's data handling policies; do not assume immediate physical erasure on stop. Only synthetic data may be submitted.

Resetting a file affects only the editor. The test harness runs 24 seeded learning checks with real Python imports. Its output is untrusted: a learner can alter Python behavior or print misleading results. It must not be used to award certificates or authorize access. No terminal accepting arbitrary shell commands, package installation, AI Tutor, subscription or real production-cloud integration is enabled yet.

## Tests / Vérifications

```sh
python -m pip install -r hosted/requirements-test.txt
python -B -m unittest discover -s hosted/tests -v
npm test
python3 -B maintenance/test_releases.py
```

Browser test requires Playwright and a Chromium binary, and a free loopback port 8765. In a private shell:
```sh
export ATLAS_BROWSER_TEST_DIR="$(mktemp -d)"
python -B -m hosted.tests.browser_fixture &
fixture_pid=$!
# Wait for the loopback server and the invitations file, then:
. "$ATLAS_BROWSER_TEST_DIR/invites"
CHROME_BIN=/path/to/chromium ATLAS_TEST_ORIGIN=http://127.0.0.1:8765 \
ATLAS_SCREENSHOT="$ATLAS_BROWSER_TEST_DIR/desktop.png" node hosted/tests/browser.cjs
kill "$fixture_pid"
rm -rf "$ATLAS_BROWSER_TEST_DIR"
```
The browser fixture sends no AWS requests. It uses synthetic output to validate HTTP, login, editing, text rendering and layout.

### Official references (reviewed 2026-12-28)

- [AWS Code Interpreter API examples](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-api-reference-examples.html): writeFiles and executeCommand.
- [AWS GetCodeInterpreter](https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_GetCodeInterpreter.html): configuration preflight.
- [AWS network configuration](https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_CodeInterpreterNetworkConfiguration.html): network mode.
- [AWS StartCodeInterpreterSession](https://docs.aws.amazon.com/boto3/latest/reference/services/bedrock-agentcore/client/start_code_interpreter_session.html): session timeout.
- [AWS StopCodeInterpreterSession](https://docs.aws.amazon.com/bedrock-agentcore/latest/APIReference/API_StopCodeInterpreterSession.html): lifecycle cleanup.

## Optional local GPU lab (operator-only)

A personal workstation GPU can accelerate curated inference exercises, without sending model inputs to a hosted model vendor. It is not a suitable boundary for arbitrary learner code. Do not mount the workstation filesystem or expose Docker, SSH, Ollama or a GPU service to learners. A later GPU lab should use an explicitly approved private host, fixed benchmark workloads, authenticated requests, restricted network access and measured resource quotas. The Python sandbox is independent of this host. No GPU is required for the Cloud Lab pilot.

## Private tutor and server-side assessment (next pilot)

A third execution action, **Server assessment**, generates 24 randomized synthetic
inputs on the backend, writes only the inputs and a runner into a fresh sandbox,
and compares the returned JSON against expected outputs held by Atlas. The
existing public 24 checks remain unchanged. Scores are broken down by skill.
Malformed output is rejected; no submitted code runs on the FastAPI host. A
learner could forge sandbox results, so this is not tamper-proof certification.

### AI Tutor (disabled by default)

The tutor uses one operator-controlled LiteLLM gateway with a model allowlist.
The user chooses a configured model and one of four predefined tutoring topics,
then explicitly consents. No learner code, free-form text, username, invitation,
test output or private file is sent. The assistant has no tool calls, shell,
network-access actions or write privileges. Its output is untrusted plain text.
No live provider call was made in this version.

Configure the gateway separately with an application virtual key (never the
master key), model-scoped authorization, a low budget and concurrency limit,
limited output tokens, no retries or cross-provider fallbacks, and reviewed
retention/logging. Use an approved TLS endpoint or a loopback gateway on the
same protected host. Names below are gateway aliases, not actual model IDs.
Only configure the providers already authorized and linked by the operator.

```sh
ATLAS_ENABLE_TUTOR=0
ATLAS_TUTOR_GATEWAY=https://<private-gateway>
ATLAS_TUTOR_KEY=<secret-from-operator-secret-store>
ATLAS_TUTOR_MODEL_OPENAI=atlas-openai
ATLAS_TUTOR_MODEL_CLAUDE=atlas-claude
ATLAS_TUTOR_MODEL_GEMINI=atlas-gemini
# Optional, operator-only curated prompts on an isolated inference machine:
# ATLAS_TUTOR_MODEL_LOCAL=atlas-private-gpu
ATLAS_TUTOR_GLOBAL_DAILY_LIMIT=5
ATLAS_TUTOR_USER_DAILY_LIMIT=2
```

The backend counts attempts durably before forwarding, including failed calls,
rejects repeated IDs, serializes tutor requests, bounds output size, and never
follows redirects. Gateway-side budgets and request limits also remain required.
A timeout does not establish that the upstream request was unbilled.
Provider API credentials are different from consumer ChatGPT, Claude or Gemini
subscriptions; no personal account login is implemented or simulated.

### Private GPU plan

Keep the RTX 5090 on a separate trust boundary. Run a reviewed inference-only
service such as Ollama on loopback; its model artifacts, licenses, GPU drivers,
CUDA compatibility, latency, context limits and VRAM need actual verification.
Use an operator-approved encrypted private connection with authentication and
restrict its policy to the gateway and inference route. Never expose a raw Ollama
port, forward public router ports, allow remote shell access, mount personal
files, or run untrusted learner code on the workstation. Start with one
curated synthetic request at a time; stop when unavailable, with no silent
cloud fallback. The local alias is not enabled until this is reviewed and tested.

### AWS infrastructure

`cloud-interpreter.json` is an un-applied CloudFormation template for the
dedicated SANDBOX interpreter. There is deliberately no runtime role, persistent
storage, public networking or host. The approved caller role and trust policy
must match the private host's real workload identity. Do not apply this template
or enable the service until the operator approves. Validate it in the target
region, review a change set, and test the resulting dedicated interpreter and
session cleanup before granting learner access.

Official references (reviewed 2026-12-29):

- [AWS custom interpreter resource](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrockagentcore-codeinterpretercustom.html)
- [AWS session management](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-session-characteristics.html)
- [AWS pricing](https://aws.amazon.com/bedrock/agentcore/pricing/)
- [LiteLLM model access](https://docs.litellm.ai/docs/proxy/access_management/llm) and [virtual key budgets](https://docs.litellm.ai/docs/proxy/key_budgets)
- [Ollama network configuration](https://docs.ollama.com/faq)

Do not run a public beta with the existing invite-only authentication mechanism.
A commercial release needs stronger identity, explicit abuse protection,
payment entitlement enforcement, independent security review and real device
testing.

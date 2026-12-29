# Validation | 2026-12-28

Base: public main revision 2ce82b8d13ff2f93b0e647e35ace21a5655d2e59.

- 21 Python unit/API tests passed, with AWS SDK calls mocked.
- 99 existing Node tests and 2 release maintenance tests passed.
- Real local CPython, trusted fixtures only: starter 11/24; corrected 24/24.
- Chromium private browser fixture: 320, 390, 768 and 1440 px, FR/EN, day/night, sign in/out, file tabs, edit, output isolation and horizontal overflow checks.
- No changes to public course files or generated cache.
- Basic credential-pattern scan: no matching AWS access key or PEM private key markers in scanned source files. This is not a full security audit.

No AWS invocation, paid service creation, DNS change or public deployment. The exact live SDK responses, runtime image, IAM policy, network isolation and actual cost must be validated in an approved test. No iOS Safari or Android native device validation was performed. No independent certification or production SLA is claimed. The hosted editor is a basic multi-file textarea, not a full IDE.

The FastAPI TestClient in this environment reports a deprecation warning about httpx; all tests still pass. This does not affect the deployed runtime. Review the test transport when upgrading dependencies.

## Update | 2026-12-29

- Previous AWS managed interpreter smoke test: one explicitly approved
  60-second session in us-east-1, 24/24 independent synthetic assertions,
  execution in 61 ms, total API sequence in 2.10 seconds; explicit stop confirmed.
  This was the system interpreter, not the dedicated custom adapter.
- 33 hosted Python tests, including 12 added tests for tutor authorization,
  duplicate request handling, quota, provider response failures, model allowlists,
  server grading of actual trusted CPython fixtures and mocked sandbox lifecycle.
- 99 public Node tests and 2 release-maintenance tests passed. No public course
  assets, cache manifest or Pages settings changed.
- Browser tests extended for tutor consent, model selection, language, theme,
  output escaping and four viewport widths. The execution environment currently
  lacks the Chromium executable (broken system launcher); the new visual tests
  could not run here. CI/API tests do not substitute for visual validation.
- No new cloud infrastructure or provider calls, no user code sent to the tutor,
  no GPU connection established. Actual GPU inference, runtime IAM, isolation,
  deployment security and billed cost remain unverified. Keep cloud and tutor
  features disabled and the branch in draft until these gates pass.
- AWS CloudFormation ValidateTemplate succeeded in us-east-1 for the proposed
  interpreter template; it is not deployed. Validation does not prove runtime
  configuration or IAM access. No new custom interpreter was observed.

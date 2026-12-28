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

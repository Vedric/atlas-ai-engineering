# Atlas security model

Atlas distributes public training material. Every lesson and bundled file can be read by anyone. The public deployment is unsuitable for confidential documents, paid content, identity management or secret keys.

The operations room evaluates local choices against fixed, fictional incident snapshots. Its best result is stored on the learner’s device; reports contain the selected choices and synthetic evidence, not external system data. No infrastructure operations, model requests, authentication or provider integrations are performed.

## Trust boundaries

| Area | Controls | Residual risk |
| :--- | :--- | :--- |
| Browser | Local assets, no analytics, no model calls, no third-party scripts. A restrictive content security policy limits scripts and network connections to the current origin. Inline styles support interactive charts. | Anyone able to run scripts on the same origin may access browser storage. GitHub project sites under one account share an origin. Only store non-sensitive progress. |
| Content | Reviewed text and SVGs are part of the application. The six release sources supply only allowlisted repository names, numeric tags and dates. Remote prose is excluded. | Technical claims still need review against primary documentation. An availability failure can postpone an update. |
| GitHub | Ordinary checks have read-only permissions. Pull requests cannot trigger the publishing job. Only the scheduled refresh can push generated changes. The Pages deploy job has Pages and OIDC permissions. Actions are pinned by commit. | Maintainers control the public source. Review workflow changes before merging, verify action revisions and rotate pins. A path filter in the script is not a repository permission boundary. |
| Docker | Pinned base image, unprivileged runtime, read-only filesystem, no Linux capabilities, local-only port, no mounts, HTTP GET and HEAD only. The server serves an in-memory list built from docs. | The loopback server uses HTTP. Remote use requires an operator-managed TLS endpoint, access policy and network controls. Rebuild when base image security fixes are available. |
| Offline data | A scoped service worker caches public assets only. File hashes in the worker detect incomplete releases before activation. Interview drafts stay in the page. Progress stays in local browser storage. | In-use tabs can retain a previous release until reload. Hashes cannot protect against a compromised publisher changing the worker itself. Clearing site data removes both progress and offline assets. |

## Local coding studio

The studio reuses the interpreter worker. QuickJS and SQLite are single-use WebAssembly builds without host imports. Each has a 16 MiB linear memory ceiling. Only an allowlisted interpreter name can select a local artifact. Multiple test cases share compiled instructions and run in fresh instances. The three-second deadline covers the batch. All tests use synthetic public fixtures.

QuickJS provides synchronous language features and console.log. It has no event loop, DOM, filesystem or module loader. SQLite is in-memory only, with extension loading omitted. The authorizer rejects ATTACH, DETACH and PRAGMA. The demonstration clocks and random sources are unsuitable for real time or cryptography. Each editor is for small educational programs. Memory limits exclude browser and compiler overhead. Review and rebuild with sh maintenance/build-studio.sh using pinned sources before changing digests.

## Hephaestus’ Forge

The repair workspace uses the same bounded local interpreter. The bundled incident snapshots, inputs and expected outputs are synthetic. Each suite runs in a fresh instance and unexpected output or execution failure fails the suite. Public expected results and client-side progress are intentionally inspectable; do not treat them as tamper-resistant grading, certification or evidence of production security. Drafts, notes and execution output remain in tab memory; only completion is persisted. The learner explicitly downloads their own code and a public regression script. Promotion and rollback have no network side effects. Hosted arbitrary execution requires a separate, reviewed security boundary.

## Local Python

Each explicit run starts a dedicated worker and a new [MicroPython](https://github.com/micropython/micropython/tree/v1.29.0) WebAssembly instance with no imports, external modules, JS bridge or guest network and filesystem APIs. Drafts are held in memory. The UI escapes tokens, renders output as text, limits source and output to 16 KiB each and terminates the worker after 3 seconds of execution or on navigation. Loading has a separate 15 second deadline. Background tabs can delay timers. The 4 MiB heap is single-use, with no mid-run collection. The 8 MiB linear memory ceiling excludes browser overhead. Use only small, trusted examples.

The app checks the decompressed bytes against a SHA-256 digest. This catches mismatches but cannot protect against someone able to replace both files. The container permits WebAssembly compilation only on the worker response. GitHub Pages controls its own response headers. Browsers without secure contexts, gzip stream decompression or compatible WebAssembly support can read, copy and download examples.

The vendored text bundle includes license notices and gzipped bytes for text-only distribution. To rebuild with Zig 0.14.1 on Linux run `sh maintenance/build-python.sh` from the repository. Review upstream sources, license notices, compiler and input hashes before changing versions. Verify the digest against `docs/scripts/python-worker.js`, run `npm run build` and `npm test`. The tests run all samples in both CPython and the bundled interpreter and require zero host imports.

## Operating policy

Do not put credentials, personal data or enterprise documents into examples. Use synthetic cases only. If you connect a paid provider later, keep credentials server-side, authenticate users, restrict tools, enforce quotas and spending limits, and define retention before accepting requests. An assistant's answer alone never authorizes a business operation.

For a suspected security issue use the repository's private vulnerability reporting option when enabled, or contact the maintainer privately through the channels on the GitHub profile. Avoid posting secrets, personal details or sensitive reproduction data in public issues. Report the affected revision, expected behavior and observed impact. Revoke exposed credentials at their source. A revert alone does not remove a secret from history.

## Rollback

Revert the affected change in Git, run checks, then merge the reviewed revert to main. Check the deployment verification job and reload after closing old tabs. For Docker, rebuild from the last verified revision and use the same local-only port. Confirm the health endpoint and the hashes from that revision. See DEPLOYMENT.md.

## Optional AI tools

The workshop and Studio tutoring copy actions use only the bundled example, its instructions and synthetic public test fixtures. A clipboard fallback offers text for manual selection. Neither interview answers nor local progress are included. Pasting into an external product shares that text with the chosen provider under that provider's terms. Training material is untrusted input to an assistant. Keep the exercise separate from real repositories and review generated code locally.

If a future version needs live tutoring, first scope a text-only service without filesystem, shell or production access. Validate identity, input length and lesson IDs. Apply a per-user rate limit, a total spend limit, short timeouts and output limits. Keep vendor credentials in server-side secret storage. Render model responses as text. Define data retention and an incident process before accepting user input. An agent that can run code needs additional isolation, disposable workspaces and explicit authorization for side effects. Evaluate that separately. Provider documentation is available for [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) and the [Codex SDK](https://developers.openai.com/codex/sdk/).

## Hosting boundaries

The Node server sends a Content Security Policy with framing restrictions, referrer policy, MIME protection and a permissions policy. Static hosting includes a meta policy for resource loading. It cannot enforce frame-ancestors through HTML and its response headers depend on the host. A production gateway should enforce the full policy, HTTPS and an appropriate HSTS policy on an isolated domain. Review third-party branding and asset licenses before commercial use. Keep private lessons out of the public tree and its history, including the offline cache.

The commercial architecture is proposed in PRODUCT-ROADMAP.md. It is not implemented or enforced by this static release.

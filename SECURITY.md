# Atlas security model

Atlas distributes public training material. Every lesson and bundled file can be read by anyone. The public deployment is unsuitable for confidential documents, paid content, identity management or secret keys.

## Trust boundaries

| Area | Controls | Residual risk |
| :--- | :--- | :--- |
| Browser | Local assets, no analytics, no model calls, no third-party scripts. A restrictive content security policy limits scripts and network connections to the current origin. Inline styles support interactive charts. | Anyone able to run scripts on the same origin may access browser storage. GitHub project sites under one account share an origin. Only store non-sensitive progress. |
| Content | Reviewed text and SVGs are part of the application. The six release sources supply only allowlisted repository names, numeric tags and dates. Remote prose is excluded. | Technical claims still need review against primary documentation. An availability failure can postpone an update. |
| GitHub | Ordinary checks have read-only permissions. Pull requests cannot trigger the publishing job. Only the scheduled refresh can push generated changes. The Pages deploy job has Pages and OIDC permissions. Actions are pinned by commit. | Maintainers control the public source. Review workflow changes before merging, verify action revisions and rotate pins. A path filter in the script is not a repository permission boundary. |
| Docker | Pinned base image, unprivileged runtime, read-only filesystem, no Linux capabilities, local-only port, no mounts, HTTP GET and HEAD only. The server serves an in-memory list built from docs. | The loopback server uses HTTP. Remote use requires an operator-managed TLS endpoint, access policy and network controls. Rebuild when base image security fixes are available. |
| Offline data | A scoped service worker caches public assets only. Interview drafts stay in the page. Progress stays in local browser storage. | Old tabs can retain a previous release. Remove site data to clear progress and offline assets from that device. |

## Operating policy

Do not put credentials, personal data or enterprise documents into examples. Use synthetic cases only. If you connect a paid provider later, keep credentials server-side, authenticate users, restrict tools, enforce quotas and spending limits, and define retention before accepting requests. An assistant's answer alone never authorizes a business operation.

For a suspected security issue use the repository's private vulnerability reporting option when enabled, or contact the maintainer privately through the channels on the GitHub profile. Avoid posting secrets, personal details or sensitive reproduction data in public issues. Report the affected revision, expected behavior and observed impact. Revoke exposed credentials at their source. A revert alone does not remove a secret from history.

## Rollback

Revert the affected change in Git, run checks, then merge the reviewed revert to main. Check the deployment verification job and reload after closing old tabs. For Docker, rebuild from the last verified revision and use the same local-only port. Confirm the health endpoint and the hashes from that revision. See DEPLOYMENT.md.

## Optional AI tools

The workshop copy action uses only the bundled example and its instructions. A clipboard fallback offers text for manual selection. Neither interview answers nor local progress are included. Pasting into an external product shares that text with the chosen provider under that provider's terms. Training material is untrusted input to an assistant. Keep the exercise separate from real repositories and review generated code locally.

If a future version needs live tutoring, first scope a text-only service without filesystem, shell or production access. Validate identity, input length and lesson IDs. Apply a per-user rate limit, a total spend limit, short timeouts and output limits. Keep vendor credentials in server-side secret storage. Render model responses as text. Define data retention and an incident process before accepting user input. An agent that can run code needs additional isolation, disposable workspaces and explicit authorization for side effects. Evaluate that separately. Provider documentation is available for [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) and the [Codex SDK](https://developers.openai.com/codex/sdk/).

## Hosting boundaries

The Node server sends a Content Security Policy with framing restrictions, referrer policy, MIME protection and a permissions policy. Static hosting includes a meta policy for resource loading. It cannot enforce frame-ancestors through HTML and its response headers depend on the host. A production gateway should enforce the full policy, HTTPS and an appropriate HSTS policy on an isolated domain. Review third-party branding and asset licenses before commercial use. Keep private lessons out of the public tree and its history, including the offline cache.

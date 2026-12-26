# Atlas product roadmap

Status: 26 December 2026. Design proposal, not a claim that accounts, payments, hosted labs or store apps already exist.

## Existing foundation

The public application is static, bilingual, works with local examples and has a PWA manifest and offline cache. Local MicroPython, QuickJS and SQLite exercise runners have no host imports. Keep this fast, inexpensive public experience, preserve course IDs and keep progress exportable. Public static assets cannot enforce paid access. Never put subscriber-only material in the public repository, static bundle, or service worker.

## Proposed offerings

| Capability | Atlas Open | Atlas Plus | Atlas Pro |
| :--- | :--- | :--- | :--- |
| Core learning, glossary, sample diagrams, local coding | Yes | Yes | Yes |
| Full in-depth paths and graded projects | Sample | Full | Full |
| Cross-device progress and personal learning plan | Local only | Synced | Synced |
| Text tutoring with approved providers and measured usage | No or limited trial | Included capped allowance | Higher capped allowance |
| Isolated full Python and framework labs with dependency images | Local interpreter only | Limited lab minutes | Larger lab quota, GPU only where justified |
| Project portfolio, review rubrics and production incident missions | Sample | Full | Full plus advanced missions |

These are proposed product boundaries, not live entitlements or a price offer. Keep existing public learning material accessible and license-compatible. Monetize new value, particularly hosted compute, tutoring, feedback and structured assessment. Validate demand and unit economics before committing to prices or included GPU hours. Do not promise unlimited expensive inference.

## Architecture and security gates

1. Retain the current static front end and separate protected content service. Start with one authenticated backend and PostgreSQL, managed identity, object storage for artifacts, and a managed job queue only when asynchronous remote labs require it. Avoid multiple microservices, Kubernetes or a vector DB unless demonstrated load or requirements demand them.
2. Add secure user authentication with verified identity, short-lived server sessions (Secure, HttpOnly, SameSite cookies for web), CSRF defenses, revocation, rate limits, authorization per resource and tenant. Do not trust entitlements, progress scores or payment confirmations from the client.
3. Store entitlements server-side, keyed by account, product and expiry. Use a hosted payment provider for web subscriptions, validated webhook signatures, deduplicated event IDs, replay resistance, idempotent reconciliation, cancellation and refund handling. Test sandbox purchases and restore flows. Check accessibility, tax and privacy obligations before charging. Keep private content out of service-worker caches unless an explicit offline entitlement protocol is independently reviewed.
4. For text tutoring, implement a narrow provider adapter with a trusted lesson/test context and an explicit user-initiated submission of code. No automatic upload of drafts. Enforce input and output sizes, per-user and global usage budgets, timeouts, concurrency and provider errors. Encrypt credentials in managed secrets, do not log prompts or secrets by default, honor deletion and retention choices. Model output is untrusted and cannot authorize tool execution.
5. For full Python, PyTorch, Transformers and GPU labs, run in disposable isolated environments with prebuilt reviewed dependency images, non-root execution, restrictive egress, no access to host or service credentials, memory/CPU/time quotas, artifact size limits and job cleanup. For adversarial multi-tenant code, evaluate stronger VM/microVM isolation instead of treating a shared container as a security boundary. Separate cloud labs and real provider actions; require explicit confirmation before any chargeable resource creation. Start CPU-only, verify demand, then introduce GPU pools.
6. Observability: track availability, execution latency, failed tests, queue saturation, abuse, cost per successful run and provider throttling without storing learner code by default. Test restore and rollback, incident response, data export/deletion and abuse handling. Run bilingual acceptance checks, keyboard navigation, touch, color contrast, reduced motion and multiple device viewports.

## Codex, Claude, Gemini

Current Studio offers explicit copying of a tutoring prompt containing only a synthetic exercise and reference test fixtures. It does not authenticate with providers or send learner code.

- OpenAI: [Sign in with ChatGPT quickstart](https://developers.openai.com/siwc/quickstart) describes identity and optional use of eligible ChatGPT plan usage. The commercial website path is currently a limited partner trial; open-source integration has a distinct registration/eligibility flow. Verify Atlas eligibility and obtain any needed approval, OAuth registration, scopes, token storage and revocation behavior before integrating. This is not automatic access to a user's ChatGPT conversations. The [Codex SDK](https://developers.openai.com/codex/sdk/) is a separate server-side agent integration; never expose an agent's shell to an untrusted learner. For a first tutor, use a text API on the server with authorized scoped credentials ([API authentication](https://developers.openai.com/api/reference/overview)).
- Anthropic: [Claude Platform authentication](https://platform.claude.com/docs/en/manage-claude/authentication) describes developer credentials and workload identity. Use a documented supported method for the application; do not re-use consumer Claude session tokens or assume a Claude subscription confers API quota. Assess [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview) only after lab isolation and permissions are established.
- Google: [Gemini API authentication](https://ai.google.dev/gemini-api/docs/api-key) associates credentials with a Cloud project for billing and permissions. Use a restricted credential or a supported managed identity, server-side; a Google identity sign-in does not itself grant consumer Gemini usage to Atlas. Verify billing, quotas and data policies separately.

## Mobile release preparation

First improve the existing installable web app and test actual iPhone, iPad and Android devices, offline restoration, touch and the responsive code editor. Consider a thin cross-platform shell only after a real account/backend exists; add native value such as offline lessons, bookmarks and device notifications rather than a bare web wrapper. App Store and Google Play distribution require developer accounts, platform review, privacy disclosures, account deletion and store-specific billing compliance. For digital subscriptions, plan for StoreKit and Google Play Billing where required, validate store receipts/purchase tokens on the backend and unify entitlements. Review current regional exceptions before release. No store registration, subscription purchase or payment system should be activated without explicit owner approval.

Official sources (checked 26 December 2026): [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Google Play Payments Policy](https://support.google.com/googleplay/android-developer/answer/9858738).

## Milestones with exit criteria

- Public learning: workshop coverage, deterministic calculations and actual browser execution verified.
- Product beta: isolated staging, secure accounts, progress sync and text tutoring with chosen approved providers, deletion/export tested and cost caps validated. No billing until security and accounting review.
- Paid beta: signed webhook and entitlement tests, sandbox cancellation/restore/refund, no protected assets disclosed, remote lab abuse and resource caps verified.
- Native launch: store approvals and purchases/restores tested on physical devices, localized accessibility and offline flows validated; release rollback and incident response rehearsed.

The commercial boundary should remain outside the static public edition. Protect private editions and customer data from the public Git history.

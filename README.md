![Atlas AI Engineering — Interactive lessons, experiments and cloud labs](.github/project-banner.svg)

# Atlas AI Engineering

What should an AI assistant do when a museum visitor asks about a price missing from every source? Start with that question, then follow the same evidence problem through retrieval, model inference and production monitoring.

[Open in French](https://ai.atlaspath.dev/?lang=fr) · [Open in English](https://ai.atlaspath.dev/?lang=en) · [Interactive attention demo](https://ai.atlaspath.dev/?lang=en#schemas/4) · [Payment incident exercise](https://ai.atlaspath.dev/?lang=en#terrain/2)

<p align="center">
  <img src="https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/files/python-logo-only.svg" height="30" title="Python" alt="Python"> &nbsp;
  <img src="https://avatars.githubusercontent.com/u/9950313?s=200&v=4" height="30" title="Node.js" alt="Node.js"> &nbsp;
  <img src="https://avatars.githubusercontent.com/u/5429470?s=200&v=4" height="30" title="Docker" alt="Docker"> &nbsp;
  <img src="https://raw.githubusercontent.com/hashicorp/design-system/main/packages/flight-icons/svg/terraform-color-24.svg" height="30" title="Terraform" alt="Terraform"> &nbsp;
  <img src="https://avatars.githubusercontent.com/u/2232217?s=200&v=4" height="30" title="AWS" alt="AWS"> &nbsp;
  <img src="https://avatars.githubusercontent.com/u/6844498?s=200&v=4" height="30" title="Azure" alt="Azure"> &nbsp;
  <img src="https://avatars.githubusercontent.com/u/2810941?s=200&v=4" height="30" title="Google Cloud" alt="Google Cloud">
</p>

Atlas teaches applied AI engineering in English and French through 32 lessons. Nine core modules pair Greek mythology with engineering decisions. The interactive examples use synthetic data, so you can change an input and compare outcomes without a model provider or an API key.

## 🧭 Pick a starting point

[Find your starting point](https://ai.atlaspath.dev/?lang=en#orientation) · [Find your path in French](https://ai.atlaspath.dev/?lang=fr#orientation) · [Changelog](CHANGELOG.md)

| Where to start | What to try |
| :--- | :--- |
| [Beginner](https://ai.atlaspath.dev/?lang=en#debutant) | Nine lessons from rules and training data to a first Python condition and CUDA indexing |
| [Core](https://ai.atlaspath.dev/?lang=en#module/3) | Nine technical modules, three cloud incidents and three guided projects |
| [Architecture](https://ai.atlaspath.dev/?lang=en#systems) | Six cases that follow data between tools |
| [Expert](https://ai.atlaspath.dev/?lang=en#expert) | Eight production exercises on load, KV memory, Roofline, batching, traces, speech recognition, canaries and SLOs |

[Run locally](#quick-start) · [Coding studio](#coding-studio) · [Cloud labs](#cloud-and-python) · [Source map](#source-map) · [Maintenance](#validate-and-maintain)

Open the [interactive diagrams](https://ai.atlaspath.dev/#schemas) or [business cases](https://ai.atlaspath.dev/#terrain). The learning dashboard carousel supports touch, trackpad, arrow controls and keyboard navigation. Existing links to the original nine diagrams remain valid. System motion preferences apply to transitions, diagrams and scrolling.

## What to try

* **Attention**. Change one scaled logit in a three-token example. Follow the softmax weights and the weighted sum of values.
* **Retrieval**. Keep the four highest-ranked passages, then rerank the same candidates. Observe recall change from 2/3 to 3/3 while the evidence set stays fixed.
* **Inference**. Move from 12 to 13 concurrent sequences in a 24 GiB budget. Separate weights, runtime reserve and KV cache memory.
* **Reliability**. Decide how to handle 14 ambiguous refund requests during a provider outage. Inspect the new evidence before resuming writes.

The 9 animated diagrams with prediction exercises, 9 decision exercises, 6 labs, 63 glossary entries and 72 interview questions run locally in the browser. Pin a diagram’s final state and vary the input to compare two outcomes. Controls support step-by-step playback and reduced motion. All numerical examples use deterministic synthetic inputs. Published case studies have separate source links. No model provider, API key or database is required.

## Engineering in production

[Ariadne’s thread](https://ai.atlaspath.dev/?lang=en#forge/ariadne) · [Le fil d’Ariane](https://ai.atlaspath.dev/?lang=fr#forge/ariadne)

Edit access, ranking and retrieval logic across three Python files. The browser combines them in order and runs twelve synthetic cases. The limited project console supports ls, cat, test and clear. Export the tar archive to run the FastAPI and SQLite replay service locally with a separate HTTP client. The original passes 5/12 and the reference repair passes 12/12. Review exported code before running it in an isolated environment. Notes and drafts last until reload. The export includes both. No hosted shell, provider authentication or external grading.


[Hephaestus’ Forge](https://ai.atlaspath.dev/?lang=en#forge) · [La Forge d’Héphaïstos](https://ai.atlaspath.dev/?lang=fr#forge)

Six repair projects provide a fictional incident log, a requirements contract, an editable Python file, public test fixtures, progressive hints and a reference solution. The local MicroPython engine runs 63 cases across validation and distinct canary sets. Learners must repair the actual code; editing invalidates the simulated release gate. Export the current source and a runnable Python 3 regression script, plus a debrief. These are executable teaching projects, not real cloud deployments or secure third-party assessment. See [the hosted-lab proposal](PRODUCT-ROADMAP.md).


[Operations room](https://ai.atlaspath.dev/?lang=en#operations) · [Salle des opérations](https://ai.atlaspath.dev/?lang=fr#operations)

Six bilingual incident drills put learners in charge of reliability, security, evaluation, GPU capacity, agent side effects and cost. Each includes five interactive architecture nodes, three independent evidence snapshots, three decisions, immediate feedback, official references and a downloadable debrief. Critical mistakes cannot be offset by other correct answers. Completion stays local and is not a professional certification. The incidents are fictional, use deterministic data and never interact with external services.

Ten topic-specific color families identify lessons, workshops, diagrams, code and incident drills in both modes without replacing status labels. Motion preferences are respected; no external font, animation library or network dependency was added.

## Learn with diagrams

![Atlas carrying a celestial sphere beside Mount Olympus](docs/assets/illustrations/olympus.webp)

[Visit the museum](https://ai.atlaspath.dev/?lang=en#parcours) to try a guided simulation of retrieval-augmented generation. Look up opening times, find an accessible entrance, then ask for a price the documents do not give. The demo runs locally and leaves learning progress unchanged. Readers can resume an unfinished lesson or go straight to [all modules](https://ai.atlaspath.dev/?lang=en#modules).

[Start with rules and models](https://ai.atlaspath.dev/?lang=en#debutant/0). Select each symbol to read its definition. Follow **Model** to see how a perceptron updates its weights, freezes them for testing and misses a change of context.

All 32 lessons now read as three continuous chapters in English and French. The diagram jumps to a chapter. Each chapter pairs an explanation with a worked step, a tool and its role in the technical flow. The optional decision at the end gives immediate feedback. Choose **Finish lesson** to record progress. Opening a formula or running an experiment leaves progress unchanged.

### Test a prediction

Try the [KV cache lesson](https://ai.atlaspath.dev/?lang=en#expert/1). Open **Math refresher** to inspect the variables and units. Then open **Python** and select **Edit and run**. The [local experiment](https://ai.atlaspath.dev/?lang=en#studio/python-expert-1) starts with 4,096 positions. With 32 layers, 8 KV heads, 128 components and 2 bytes per component, it prints 512 MiB. Change the length to 4,352 for 544 MiB. This calculation covers the raw keys and values for one sequence.

Each lesson has its own editable Python experiment with a second input and a checkable result. Examples use synthetic values and run in the existing isolated MicroPython worker. They never call a cloud provider. Each editor keeps a separate in-memory draft until the page reloads. Download your file to keep it. The 23 optional math panels use native MathML with written explanations. They require no external renderer.

The 21 tool guides connect a problem to its inputs, processing steps, output and a check. Open **A closer look** in the lesson for constraints and, in nine lessons, a quantitative chart. Choose **Technical flow** to follow the selected concept through an architecture.

[Which model fits the job?](https://ai.atlaspath.dev/?lang=en#modeles) compares the same customer request across six tasks. Change the queue from five tickets to six to compare a linear model, a decision tree and a small network with fixed illustrative weights.

Choose **Finish lesson** for the key takeaway and the next step. **Practice** groups the optional check, worked example and activity. The 21 tool courses introduce the underlying ideas before the architecture, workshop and diagnostic.

## Learning paths, films and tools

Choose one of [seven paths](https://ai.atlaspath.dev/?lang=en#paths). The core curriculum has 15 steps. New learners start with the beginner path. Reading a lesson or passing its assessment advances the selected path once. You can finish every path without taking a test. Only assessed work earns quiz results and technical, project or tool passes. Projects require three correct decisions for a pass. Switching paths preserves shared progress in this browser.

The [concept map](https://ai.atlaspath.dev/?lang=en#carte/project/2) builds an ordered path for any of the 32 lessons, places independent prerequisites on the same level and reuses local credits. Open a lesson to recall a prerequisite or see where a concept is used next.

The [tool guide](https://ai.atlaspath.dev/?lang=en#tools) contains 21 short courses. Each connects principles, a labeled architecture, a technical example and a diagnostic with feedback. Tool scores have a separate progress count. [Compare two tools](https://ai.atlaspath.dev/?lang=en#compare/litellm) to identify complementary responsibilities.

Across the 32 lessons and 21 tool courses, 53 interactive diagrams explain the purpose of each component and label the information passed between stages. Follow the arrows manually or start and pause the walkthrough. The arrows show logical relationships, which may include offline preparation and evaluation.

[LiteLLM](https://ai.atlaspath.dev/?lang=en#tools/litellm) covers 24 topics in six chapters. Try the five local gateway scenarios, change the remaining time after a 429 and withdraw approval for a backup. The workshop uses a separate Azure example. Its YAML and Python snippets are for a private test environment with the required packages and credentials. Live inference may incur charges. Never enter credentials in Atlas. Check feature availability against your provider, edition and deployed version.

The [12 short films](https://ai.atlaspath.dev/?lang=en#films) run for 46 seconds each and render locally with timed captions, transcripts, playback controls and an optional original score. Reduced motion uses a representative still for each scene. The player pauses when the page is hidden. Watching a film leaves assessment scores unchanged.

## Architecture and narrated films

[Six case studies](https://ai.atlaspath.dev/?lang=en#systems) trace data across tools, with independent progress and a runnable Python exercise in each. The 22 annotated interfaces and figures are attributed in [CREDITS.md](CREDITS.md). [Twelve short films](https://ai.atlaspath.dev/?lang=en#films) include optional French or English synthetic narration, captions, transcripts and worked equations.

The optional local WebP and AAC bundles are Base64 text in `docs/assets`. Images are keyed by ID. Each audio file holds three clips in film order separated by a blank line. The service worker caches these on demand. The first visit to a new media bundle requires connectivity.

## 🏛 Applied engineering workshops

[Explore the workshop library](https://ai.atlaspath.dev/?lang=en#ateliers) · [Ateliers en français](https://ai.atlaspath.dev/?lang=fr#ateliers)

Each of the 32 lessons has a companion workshop. Compare three deterministic assumptions (96 scenarios), inspect the numerical evidence and common-scale charts, then follow a three-part technical investigation and define acceptance criteria. The simulations are synthetic and distinct from published cases. Nine additional editable Python examples reproduce the calculations in the isolated Studio. Workshop results never grant lesson credit.

Try [RAG authorization](https://ai.atlaspath.dev/?lang=en#ateliers/module-0), [GPU memory](https://ai.atlaspath.dev/?lang=en#ateliers/expert-1) or [a release canary](https://ai.atlaspath.dev/?lang=en#ateliers/project-2). The navigation now gives direct access to the workshops, Studio and [resource library](https://ai.atlaspath.dev/?lang=en#ressources).

## Coding studio

Write free-form code or solve the same twelve data problems in [Python](https://ai.atlaspath.dev/#studio/python), [JavaScript](https://ai.atlaspath.dev/#studio/js) and [SQL](https://ai.atlaspath.dev/#studio/sql). Each challenge has two levels of hints, a separate solution reveal and four example datasets. The six AI engineering missions cover authorization-aware retrieval, claim evaluation, idempotency, KV cache memory, retry budgets and a canary gate. That gives 36 independently runnable challenges across the three languages. A passing result means the output matches the fixtures. It does not certify general correctness. Drafts remain in page memory. Download code before reloading. Copy an optional tutoring prompt containing only the bundled exercise and public test fixtures, then use your own account in ChatGPT, Codex, Claude or Gemini. Atlas sends no requests to these services.

## Cloud and Python

Follow a simulated incident on [AWS](https://ai.atlaspath.dev/?lang=en#cloud/aws), [Azure](https://ai.atlaspath.dev/?lang=en#cloud/azure) or [Google Cloud](https://ai.atlaspath.dev/?lang=en#cloud/gcp). Each case has an architecture walkthrough, adjustable simulation, incident response, two interview questions and links to the provider’s documentation. Atlas makes no cloud calls.

The optional CLI instructions are read-only checks in an authorized sandbox. They can contact the provider when run in your terminal. Keep output private and confirm the account, region and project first. Provider logos in `docs/scripts/cloud.js` come from [AWS](https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_179x109.png), [Azure](https://github.com/Azure) and [Google Cloud](https://github.com/GoogleCloudPlatform). Their owners retain all rights.

The three Terraform examples reproduce local calculations for tenant filtering, reciprocal rank fusion and a retry budget. Use a separate empty directory for each example. Follow the in-app commands to format, initialize, validate and plan. They need no provider, account or apply. The examples and their variants were checked with Terraform 1.10.5. Service listings, quotas and access policies vary by environment.

The [fifteen Python labs](https://ai.atlaspath.dev/?lang=en#python) support reading, editing, local execution, reset, hints and download. The optional coaching prompt copies only the original exercise. Atlas makes no API calls to AI vendors. See [the security model](SECURITY.md) for runtime limits.

Appearance follows the device by default. Choose light or dark in the header. Progress, self-assessments and preferences stay in the current browser. Cloud cases have their own completion count. See [privacy](https://ai.atlaspath.dev/?lang=en#privacy) and [accessibility](https://ai.atlaspath.dev/?lang=en#help).

## Quick start

```sh
git clone https://github.com/Vedric/atlas-ai-engineering.git
cd atlas-ai-engineering
docker compose up --build --wait
```

The container uses the official Node Alpine image pinned by SHA-256 through Google's public Docker Hub cache. If your environment requires Docker Hub or the pinned image leaves the cache, run `docker compose build --build-arg NODE_REGISTRY=docker.io` and then `docker compose up --no-build --wait`. Both registries must serve the same digest.

Open [local Atlas](http://127.0.0.1:8080/). Use `docker compose down` to stop. If you already have Node 24, `npm start` serves the same files without Docker. See [deployment and rollback](DEPLOYMENT.md) and [continuous integration](https://github.com/Vedric/atlas-ai-engineering/actions/workflows/verify.yml).

## Static preview

Open `docs/index.html` directly for a quick look. For media, code execution and offline installation, serve the contents of `docs/` from HTTPS or run this command at the repository root.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8080/index.html) and wait for the offline status in the progress panel. The page supports subpaths, including the repository name on GitHub Pages. See [private hosting](PRIVATE_HOSTING.md) for a Linux example.

## Source map

| Path | Responsibility |
| :--- | :--- |
| `docs/scripts/metrics.js` | Pure functions for diagrams and simulations |
| `docs/scripts/mechanisms.js` | Prerequisite links and architectural stages for the 32 lessons |
| `docs/scripts/architecture.js` | Concept map, recall, diagram controls and tool course navigation |
| `docs/scripts/workbenches.js` | Technical examples, exchanges and diagnostics for the 21 tools |
| `docs/scripts/topics.js` and `docs/scripts/gateway.js` | LiteLLM reference chapters and local routing simulator |
| `docs/scripts/primers.js` | Bilingual concept cards, prerequisite links and ungraded checks for 32 lessons |
| `docs/scripts/visuals.js` | Bilingual concept diagrams, quantitative charts and key takeaways |
| `docs/scripts/pathway.js` | Bilingual lesson scenarios, model comparison and ticket perceptron |
| `docs/scripts/welcome.js`, `docs/welcome.css` | Cover, museum tour and lesson entry styles |
| `docs/scripts/depth.js` | Bilingual openings, reasoning, worked checkpoints, variations and tool explanations |
| `docs/scripts/chapters.js` | Bilingual chapters, decisions and reproducible Python experiments |
| `docs/scripts/recall.js` | Optional MathML formulas, symbols, units and worked calculations |
| `docs/reader.css` | Continuous lessons, responsive margin notes, code and equations |
| `docs/scripts/foundations.js` | Lesson stages, worked examples, practice and scratchpads |
| `docs/scripts/academy.js` | Beginner and production lessons, entry quiz and experiments |
| `docs/scripts/guidance.js` | Lab presets, provider CLI steps, local Terraform snippets and diagram comparison |
| `docs/scripts/learning.js` | Path selection, progress, narrated player and reviews |
| `docs/scripts/films.js` | Canvas storyboards, equations, cues and optional soundtrack |
| `docs/academy.css` | Responsive experiment and walkthrough styles |
| `docs/scripts/course.js` | Core lessons, references and credits |
| `docs/scripts/scenes.js` | Worked examples, additional concepts and interview cases |
| `docs/scripts/animation.js` | Interactive SVG illustrations and playback |
| `docs/scripts/field.js` | Decision exercises, published reports and release journal |
| `docs/scripts/atlas.js` | Routing, labs, quizzes and progress |
| `docs/scripts/english.js` | English lessons linked to shared answer keys, sources and control settings |
| `docs/scripts/locale.js` | Language preference and French teaching notes |
| `docs/scripts/practice.js` | Python exercises, answer reveals, predictions and role comparison |
| `server.mjs`, `compose.yaml` | Standalone server and container |
| `check-deployment.mjs` | Post-deployment content verification |
| `maintenance/` | Validated release metadata from six upstream projects |
| `check-browser.cjs` | Optional real browser tests for lessons, controls, storage recovery and offline reading |
| `check-updates.cjs` | Optional browser tests for releases, multiple tabs and failed installations |
| `tests/` | Numerical tests, course integrity and offline cache checks |

## Validate and maintain

Use Node.js 24 and Python 3.11 or newer. The standard checks require no npm or pip packages.

```sh
node cache-manifest.mjs
node --test tests/*.test.js
python3 maintenance/test_releases.py
```

For the optional browser checks, install Playwright locally in a clean checkout. The script starts its own server on loopback. It checks the three museum questions, both languages, the chapter links, formulas, decision feedback and worked examples across all 32 lessons, a complete Python round trip, seven paths, keyboard navigation, two open tabs and storage failures. Chromium also reloads the lesson with the network disabled. Set `BROWSER_PATH` only if you need to supply an executable.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium firefox webkit
node check-browser.cjs chromium
node check-browser.cjs firefox
node check-browser.cjs webkit
node check-updates.cjs chromium
node check-updates.cjs firefox
node check-updates.cjs webkit
```

Run `python3 maintenance/releases.py` to check GitHub release metadata before rebuilding the cache. Only stable numeric tags, repository names and publication dates from a fixed list can enter the journal. Missing, invalid or regressing data stops the refresh. Release notes are never inserted as application code. The weekly workflow verifies tests and refreshes the release snapshot when needed. Pull requests run with read-only permissions.

The hosted edition has a separate editorial review for material curriculum changes. Keep both languages aligned by module ID, preserve existing deep links and compare the underlying numbers and sources. Check the original documentation before changing any claim.

Use `worker.template` for cache policy changes. Atlas activates a release automatically after the browser verifies and caches the full core bundle. A fresh, untouched visit can reload once. Active sessions keep their drafts and use the update on the next page load. Copy drafts before reloading manually. Downloaded media stays cached across updates while the media manifest is unchanged and browser storage permits.

The release checker compares the HTML entry point and every public file against the deployed revision. To deploy another static copy, publish only the `docs/` directory, for example using [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Publishing a separate copy does not change the hosted edition.

## Data and scope

Reading positions, the map goal, progress, bookmarks and self assessments stay in browser storage when available. Unfinished lessons reopen at the saved concept, including across language changes. Each save merges completed lessons and earned results from local storage to preserve progress when switching tabs. The optional scratchpad survives stage changes within a lesson and clears on navigation.

Learning progress does not sync across browsers or devices. Draft interview answers are temporary. External documentation links require a connection. Local storage policies differ for file URLs and the browser can evict cached resources.

See [credits](CREDITS.md) for illustration provenance, marks and font notices. This project grants no new license over third party materials.

## Product evolution

See [the implementation roadmap](PRODUCT-ROADMAP.md) for proposed accounts, genuinely useful subscriber features, approved AI tutoring, isolated full-runtime labs and mobile releases. These are not active in the public static edition.

# Atlas deployment guide

The GitHub Pages site and the container serve the same public files. Pages is the primary deployment. The container runs independently and only binds to loopback by default. Choose one path.

## Public website

1. Edit a branch and open a pull request. Run `npm run build` after changing public assets. Commit the generated `docs/sw.js` with the source changes.
2. The Atlas checks workflow runs the Node.js and Python tests, builds the Docker image, waits for its health check and compares the running container with the checkout.
3. After merge, the workflow on main publishes the static directory using GitHub Pages. A separate read-only job verifies the live responses against the deployed revision. Inspect the Actions log if a mismatch persists after retries. This check can signal a failure after publication. Roll back by reverting the affected change through another pull request.
4. To reproduce the verification from the deployed commit, run `npm run check:live -- https://ai.atlaspath.dev/ --retry`. Use the final HTTPS URL because the check rejects redirects. The retry option rechecks only failed responses. It compares the entry point and every public file in `docs/` with the deployed bytes using SHA-256.

### Updating an offline copy

The browser checks for changes on navigation. Atlas also checks when connectivity returns, on foregrounding after five minutes since the last check, and hourly in a visible tab. The new worker activates after all required files pass integrity checks. An incomplete installation leaves the existing worker in control. Correct the deployment and reopen the page online to retry. Serve files without rewriting their contents.

A fresh, untouched visit can reload once. An active tab keeps its open exercise until the next page load. The first transition from the old manual updater may need one more refresh after installation. No button or cache clearing is required. Saved progress belongs to this browser and origin. Manually reloading closes in-memory drafts, so copy them first.

Run `node check-updates.cjs chromium`, `node check-updates.cjs firefox` or `node check-updates.cjs webkit` with the browser dependencies listed in the README. Each test uses a local server with two tabs and an intentionally inconsistent release. The WebKit test disconnects the local server and simulates the return of connectivity.

To deploy a fork, select GitHub Actions under Settings, Pages. The workflow consumes the URL returned by the deployment action. The service worker supports a repository path prefix.

## Self-hosted copy

Use Docker Engine with Docker Compose v2. The build downloads the pinned Node base image. No package registry tokens, paid model providers or database configuration are required.

```sh
git clone https://github.com/Vedric/atlas-ai-engineering.git
cd atlas-ai-engineering
docker compose up --build --wait
curl -fsS http://127.0.0.1:8080/healthz
```

Open [Atlas on this host](http://127.0.0.1:8080). The default loopback binding keeps the HTTP port off the public network. If the port is occupied, set ATLAS_PORT to an available local port. To stop the service, run `docker compose down` from the checkout.

### Rehearse a release

Record the current revision with `git rev-parse HEAD`. Check out a new reviewed revision, set ATLAS_TAG to the short commit identifier, then run `docker compose up --build --wait`. Confirm the health endpoint and run `npm run check:live` from that checkout with Node 24. If necessary, return to the recorded revision in a clean checkout and repeat the same command with the previous tag. Keep the old image until validation passes.

### Weekly maintenance

On Mondays the scheduled workflow checks the upstream release feeds. If publication dates and tags are valid and changed, it commits the generated release list and offline manifest and passes that commit to the deployment workflow. A failed refresh leaves the previous deployment intact. Manual runs of Atlas checks validate the feeds without committing. A release entry is a reference to upstream documentation, not a compatibility guarantee. Editorial changes require independent source verification.

### Before a paid launch

The current public course has no signup, checkout, vendor calls or private area. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) exclude running a commercial SaaS or a site primarily facilitating commercial transactions. Move the service to a suitable host before enabling either. The container is a portable starting point for the public UI. Restrict paid material on the server and exclude it from public assets and offline caches. Establish access control, billing safeguards, support and privacy procedures separately. See [the security model](SECURITY.md).

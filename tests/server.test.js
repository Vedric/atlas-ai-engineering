const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
let app, base;
before(async () => {
  const { makeServer } = await import("../server.mjs");
  app = makeServer();
  app.listen(0, "127.0.0.1");
  await once(app, "listening");
  base = "http://127.0.0.1:" + app.address().port + "/";
});
after(async () => {
  if (app) {
    app.close();
    await once(app, "close");
  }
});
test("Health reports the active worker fingerprint", async () => {
  const r = await fetch(base + "healthz");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("cache-control"), "no-store");
  const status = await r.json();
  assert.equal(status.status, "ok");
  assert.match(status.build, /^[a-f0-9]{12}$/);
});
test("The running server returns every expected critical asset byte for byte", async () => {
  const { verifyDeployment } = await import("../check-deployment.mjs");
  const { readdirSync } = require("node:fs");
  const docs = require("node:path").resolve(__dirname, "../docs");
  const published = readdirSync(docs, {
    recursive: true,
    withFileTypes: true,
  }).filter((entry) => entry.isFile() && !entry.name.startsWith("."));
  assert.equal(await verifyDeployment(base), published.length + 1);
});
test("HEAD and conditional requests preserve cache validators", async () => {
  const r = await fetch(base + "sw.js?update=1", { method: "HEAD" });
  assert.equal(r.status, 200);
  assert.equal(await r.text(), "");
  assert.equal(r.headers.get("cache-control"), "no-cache");
  const c = await fetch(base + "sw.js", {
    headers: { "If-None-Match": r.headers.get("etag") },
  });
  assert.equal(c.status, 304);
});
test("Identity and gzip variants have the same decoded content", async () => {
  const resp = async (value) =>
    fetch(base + "scripts/course.js", {
      headers: { "Accept-Encoding": value },
    });
  const a = await resp("gzip"),
    b = await resp("gzip;q=0, identity");
  assert.equal(a.headers.get("content-encoding"), "gzip");
  assert.equal(b.headers.get("content-encoding"), null);
  assert.notEqual(a.headers.get("etag"), b.headers.get("etag"));
  assert.equal(await a.text(), await b.text());
});
test("Only public files and read-only methods are served", async () => {
  for (const path of [
    "server.mjs",
    "README.md",
    "tests/labs.test.js",
    "unknown",
    "scripts/",
  ]) {
    const r = await fetch(base + path);
    assert.equal(r.status, 404);
  }
  const r = await fetch(base, { method: "POST" });
  assert.equal(r.status, 405);
  assert.equal(r.headers.get("allow"), "GET, HEAD");
});

test("Public content and error responses share the server isolation policy", async () => {
  for (const path of ["", "scripts/atlas.js", "healthz", "missing"]) {
    const { headers } = await fetch(base + path, { method: "HEAD" });
    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("referrer-policy"), "no-referrer");
    assert.equal(headers.get("cross-origin-opener-policy"), "same-origin");
    assert.equal(headers.get("cross-origin-resource-policy"), "same-origin");
    assert.match(
      headers.get("content-security-policy"),
      /frame-ancestors 'none'/,
    );
    assert.equal(headers.get("x-frame-options"), "DENY");
  }
});

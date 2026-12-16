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
  assert.equal(await verifyDeployment(base), 19);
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

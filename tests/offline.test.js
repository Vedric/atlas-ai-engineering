const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "../docs");

test("Static offline bundle covers all six labs and works below a repository subpath", async () => {
  const scope = "https://example.org/atlas-ai-engineering/";
  const events = {},
    store = new Map();
  const cache = {
    async addAll(requests) {
      for (const { url } of requests) {
        assert.ok(url.startsWith(scope));
        store.set(
          url,
          fs.readFileSync(path.join(root, url.slice(scope.length))),
        );
      }
    },
    async match(url) {
      return store.get(url);
    },
  };
  const self = {
    registration: { scope },
    clients: { claim: async () => {} },
    addEventListener: (name, callback) => (events[name] = callback),
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, "sw.js"), "utf8"), {
    self,
    URL,
    Request,
    caches: { open: async () => cache, keys: async () => [] },
    fetch: () => {
      throw new Error("Unexpected online fetch");
    },
  });
  let result;
  for (const method of ["install", "activate"]) {
    events[method]({
      waitUntil(p) {
        result = p;
      },
    });
    await result;
  }
  async function request(url) {
    let body;
    events.fetch({
      request: new Request(url),
      respondWith(p) {
        body = p;
      },
    });
    return await body;
  }
  assert.match(String(await request(scope)), /Atlas AI Engineering/);
  assert.match(
    String(await request(scope + "index.html#labos/3")),
    /Atlas AI Engineering/,
  );
  assert.match(
    String(await request(scope + "scripts/atlas.js")),
    /Budget mémoire/,
  );
  for (const relative of [
    "assets/icons/icon-180.png",
    "assets/illustrations/olympus-phone.webp",
    "style.css",
    "manifest.webmanifest",
    "scripts/metrics.js",
  ])
    assert.ok((await request(scope + relative)).length > 0);
  assert.equal(
    await request("https://example.org/other/index.html"),
    undefined,
  );
  assert.equal(await request("https://external.example.org/"), undefined);
  assert.equal(await request(scope + "unknown"), undefined);
});

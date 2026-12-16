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

test("Only the explicit update action activates a waiting worker", async () => {
  let activations = 0,
    pending;
  const events = {};
  const self = {
    registration: { scope: "https://example.org/atlas/" },
    addEventListener(name, callback) {
      events[name] = callback;
    },
    async skipWaiting() {
      activations += 1;
    },
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, "sw.js"), "utf8"), {
    self,
    URL,
  });
  const waitUntil = (task) => {
    pending = task;
  };
  events.message({ data: "unrelated", waitUntil });
  assert.equal(activations, 0);
  events.message({ data: "activate-update", waitUntil });
  await pending;
  assert.equal(activations, 1);
});

test("An available update never reloads an exercise without confirmation", async () => {
  for (const accept of [false, true]) {
    const button = { hidden: true },
      calls = [],
      events = {};
    const registration = {
      active: {},
      waiting: { postMessage: (value) => calls.push(value) },
      addEventListener() {},
    };
    const subscribe = (name, fn) => {
      events[name] = fn;
    };
    vm.runInNewContext(
      fs.readFileSync(path.join(root, "scripts/offline.js"), "utf8"),
      {
        document: {
          documentElement: { dataset: {} },
          getElementById: (id) => (id === "refreshAtlas" ? button : null),
        },
        navigator: {
          serviceWorker: {
            register: async () => registration,
            addEventListener: subscribe,
          },
        },
        location: { protocol: "https:", reload: () => calls.push("reload") },
        window: {
          isSecureContext: true,
          confirm: () => accept,
          addEventListener: subscribe,
        },
        tr: (x) => x,
        say: () => {},
      },
    );
    await events.load();
    assert.equal(button.hidden, false);
    assert.deepEqual(calls, []);
    button.onclick();
    events.controllerchange();
    assert.deepEqual(calls, accept ? ["activate-update", "reload"] : []);
  }
});

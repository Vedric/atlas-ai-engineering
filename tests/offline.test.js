const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const root = path.resolve(__dirname, "../docs");

test("Static offline bundle covers all six labs and works below a repository subpath", async () => {
  const scope = "https://example.org/atlas-ai-engineering/";
  const events = {},
    store = new Map();
  const cache = {
    async addAll(requests) {
      for (const { url, integrity, cache, redirect } of requests) {
        assert.equal(cache, "no-cache");
        assert.equal(redirect, "error");
        assert.doesNotMatch(url, /\/(voice-|views-)/);
        assert.ok(url.startsWith(scope));
        store.set(
          url,
          fs.readFileSync(path.join(root, url.slice(scope.length))),
        );
        assert.equal(
          integrity,
          "sha256-" +
            createHash("sha256").update(store.get(url)).digest("base64"),
          url,
        );
      }
    },
    async match(url) {
      return store.get(url);
    },
  };
  const self = {
    registration: { scope },
    async skipWaiting() {
      assert.ok(store.has(scope + "index.html"));
    },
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

test("Only a complete bundle activates and cleanup respects other apps and unchanged media", async () => {
  const events = {},
    calls = [];
  const scope = "https://example.org/atlas/";
  const self = {
    registration: { scope },
    addEventListener(name, fn) {
      events[name] = fn;
    },
    async skipWaiting() {
      calls.push("activate");
    },
    clients: {
      async claim() {
        calls.push("claim");
      },
    },
  };
  let failure = true;
  const prefix = "atlas-static:" + scope + ":";
  const caches = {
    async open() {
      return {
        async addAll() {
          if (failure) throw new Error("Partial rollout");
          calls.push("complete");
        },
      };
    },
    async keys() {
      return [
        prefix + "old",
        version,
        mediaVersion,
        prefix + "media:old",
        "other-app",
      ];
    },
    async delete(key) {
      calls.push(key);
    },
  };
  const { version, mediaVersion } = vm.runInNewContext(
    fs.readFileSync(path.join(root, "sw.js"), "utf8") +
      ";({version,mediaVersion})",
    { self, caches, URL, Request },
  );
  function run(name) {
    let task;
    events[name]({
      waitUntil(p) {
        task = p;
      },
    });
    return task;
  }
  await assert.rejects(run("install"), /Partial rollout/);
  assert.deepEqual(calls, []);
  failure = false;
  await run("install");
  await run("activate");
  assert.deepEqual(calls, [
    "complete",
    "activate",
    "claim",
    prefix + "old",
    prefix + "media:old",
  ]);
});

async function session({
  first = false,
  hidden = false,
  focused = false,
  persistent = true,
  cover = false,
  refreshed = false,
} = {}) {
  const events = {},
    calls = [];
  let now = 1000000;
  const subscribe = (name, fn) => {
    events[name] = fn;
  };
  const registration = {
    active: first ? null : {},
    addEventListener: subscribe,
    async update() {
      calls.push("check");
      throw new Error("Network unavailable");
    },
  };
  const serviceWorker = {
    controller: registration.active,
    register: async (url, options) => {
      assert.equal(url, "./sw.js");
      assert.equal(options.updateViaCache, "none");
      return registration;
    },
    addEventListener: subscribe,
  };
  const document = {
    hidden,
    documentElement: { dataset: {} },
    body: { classList: { contains: () => cover } },
    querySelector: () => (focused ? {} : null),
    getElementById: () => null,
    addEventListener: subscribe,
  };
  const navigator = { serviceWorker, onLine: true };
  vm.runInNewContext(
    fs.readFileSync(path.join(root, "scripts/offline.js"), "utf8"),
    {
      document,
      navigator,
      persistent,
      Date: { now: () => now },
      tr: (f) => f,
      location: { protocol: "https:", reload: () => calls.push("reload") },
      window: {
        scrollY: refreshed ? 2933 : 0,
        performance: {
          getEntriesByType: () => [{ type: refreshed ? "reload" : "navigate" }],
        },
        isSecureContext: true,
        addEventListener: subscribe,
        setInterval(fn, ms) {
          assert.equal(ms, 3600000);
          events.tick = fn;
        },
      },
    },
  );
  await events.load();
  return {
    events,
    calls,
    document,
    navigator,
    registration,
    advance: (ms) => {
      now += ms;
    },
    change() {
      serviceWorker.controller = {};
      events.controllerchange();
    },
  };
}

test("A fresh untouched visit updates once with no dialogs, never on first install", async () => {
  const first = await session({ first: true });
  first.change();
  assert.deepEqual(first.calls, []);
  assert.match(first.document.documentElement.dataset.offline, /automatiques/);
  const page = await session();
  page.change();
  page.events.controllerchange();
  page.change();
  assert.deepEqual(page.calls, ["reload"]);
  const cover = await session({ cover: true });
  cover.advance(3600000);
  cover.change();
  assert.deepEqual(cover.calls, ["reload"]);
  assert.doesNotMatch(
    fs.readFileSync(path.join(root, "index.html"), "utf8"),
    /refreshAtlas/,
  );
});

test("An update leaves active lessons, drafts, navigation and background tabs intact", async () => {
  for (const opts of [
    { hidden: true },
    { focused: true },
    { persistent: false },
    { idle: true },
    ...["pointerdown", "click", "keydown", "input", "scroll", "hashchange"].map(
      (event) => ({ event }),
    ),
  ]) {
    const page = await session(opts);
    if (opts.idle) page.advance(60000);
    if (opts.event) page.events[opts.event]();
    page.change();
    assert.deepEqual(page.calls, [], JSON.stringify(opts));
    assert.match(
      page.document.documentElement.dataset.offline,
      /prochain chargement/,
    );
  }
});

test("Reconnect checks immediately, throttles foreground checks and keeps the working cache on failure", async () => {
  const page = await session();
  page.events.pageshow();
  page.events.visibilitychange();
  assert.deepEqual(page.calls, []);
  page.advance(3600000);
  page.document.hidden = true;
  page.events.tick();
  page.navigator.onLine = false;
  page.document.hidden = false;
  page.events.visibilitychange();
  assert.deepEqual(page.calls, []);
  page.navigator.onLine = true;
  page.events.online();
  page.events.visibilitychange();
  assert.deepEqual(page.calls, ["check"]);
  page.advance(3600000);
  page.registration.installing = {};
  page.events.tick();
  page.registration.installing = null;
  page.events.tick();
  assert.deepEqual(page.calls, ["check", "check"]);
  assert.match(
    page.document.documentElement.dataset.offline,
    /disponible hors connexion/,
  );
});

test("A restored scroll offset on refresh does not block a release, active readers still do", async () => {
  const page = await session({ refreshed: true });
  page.change();
  assert.deepEqual(page.calls, ["reload"]);
  for (const input of [
    "wheel",
    "touchstart",
    "pointerdown",
    "input",
    "keydown",
    "hashchange",
  ]) {
    const active = await session({ refreshed: true });
    active.events[input]();
    active.change();
    assert.deepEqual(active.calls, []);
  }
});

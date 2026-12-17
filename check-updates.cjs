// Local browser regression for automatic releases. No server or repository file is modified.
const { strict: assert } = require("node:assert");
const { createHash } = require("node:crypto");
const { once } = require("node:events");
const { readFileSync } = require("node:fs");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { chromium, firefox, webkit } = require("playwright");

const read = (file) => readFileSync(join(__dirname, "docs", file), "utf8");
const index = read("index.html");
const worker = read("sw.js");
const sha = (text) => createHash("sha256").update(text).digest("base64");
let release = 1;
let broken = false;
let unreachable = false;

async function run(name) {
  const { makeServer } = await import("./server.mjs");
  const files = makeServer();
  const server = createServer((req, res) => {
    if (unreachable) return req.socket.destroy();
    const path = new URL(req.url, "http://localhost/").pathname;
    if (!["/", "/index.html", "/sw.js"].includes(path))
      return files.emit("request", req, res);
    // Change only the document and its hash. A broken rollout serves an unexpected document.
    const html = index.replace(
      "<html ",
      '<html data-release="' + release + '" ',
    );
    const script = worker
      .replace(sha(index), sha(html))
      .replace(
        /const version = prefix \+ "[^"]+"/,
        'const version = prefix + "release-' + release + '"',
      );
    res.setHeader(
      "Content-Type",
      path === "/sw.js" ? "application/javascript" : "text/html",
    );
    res.setHeader("Cache-Control", "no-store");
    res.end(path === "/sw.js" ? script : broken ? index : html);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port + "/?lang=fr#";
  let browser;
  try {
    browser = await { chromium, firefox, webkit }[name].launch({
      executablePath: process.env.BROWSER_PATH || undefined,
    });
    const context = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 390, height: 844 },
    });
    context.setDefaultTimeout(16000);
    const errors = [];
    context.on("page", (p) => {
      p.on("pageerror", (err) => errors.push(err.message));
      p.on("dialog", async (d) => {
        errors.push(d.message());
        await d.dismiss();
      });
    });
    const lesson = await context.newPage();
    let loads = 0;
    lesson.on("load", () => {
      if (lesson.url().startsWith(base)) loads++;
    });
    await lesson.goto(base + "debutant/0");
    await lesson.waitForFunction(
      () => navigator.serviceWorker.controller !== null,
    );
    assert.equal(loads, 1);
    await lesson.locator('[data-concept="2"]').click();
    const media = () =>
      lesson.evaluate(
        async () =>
          (await (await fetch("./assets/voice-fr-0.txt")).text()).length,
      );
    const bytes = await media();
    assert.ok(bytes > 1000);
    const studio = await context.newPage();
    await studio.goto(base + "studio/python");
    const editor = studio.locator("#pyInput");
    const draft = "print(12345)";
    await editor.fill(draft);
    await lesson.bringToFront();

    release = 2;
    await lesson.reload();
    await lesson.locator('html[data-release="2"] #concept-2').waitFor();
    assert.equal(lesson.url(), base + "debutant/0");
    assert.ok(loads === 2 || loads === 3);
    assert.equal(await editor.inputValue(), draft);
    assert.equal(
      await studio.locator("html").getAttribute("data-release"),
      "1",
    );
    assert.equal(await lesson.locator("#refreshAtlas").count(), 0);
    console.log(name, "automatic upgrade, position and draft OK");

    // Trigger a real update check, waiting for the browser to reject a partial release.
    release = 3;
    broken = true;
    const state = await studio.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready;
      return new Promise((resolve) => {
        reg.addEventListener(
          "updatefound",
          () => {
            const w = reg.installing;
            w.addEventListener("statechange", () => {
              if (["activated", "redundant", "installed"].includes(w.state))
                resolve(w.state);
            });
          },
          { once: true },
        );
        reg.update().catch(() => resolve("redundant"));
      });
    });
    assert.equal(state, "redundant");
    // WebKit's test driver can abort a navigation before invoking the service
    // worker in offline emulation. Cut the local server connection instead.
    if (name === "webkit") unreachable = true;
    else await context.setOffline(true);
    await lesson.reload();
    await lesson.locator('html[data-release="2"] #concept-2').waitFor();
    assert.equal(await media(), bytes);
    console.log(
      name,
      "partial release rejected, offline copy and saved audio OK",
    );

    broken = false;
    release = 4;
    if (name === "webkit") {
      unreachable = false;
      await lesson.evaluate(() => window.dispatchEvent(new Event("online")));
    } else await context.setOffline(false);
    await lesson.locator('html[data-release="4"] #concept-2').waitFor();
    await studio.waitForFunction(() =>
      document.documentElement.dataset.offline?.includes("prochain chargement"),
    );
    assert.equal(await editor.inputValue(), draft);
    assert.deepEqual(errors, []);
    console.log(
      name,
      "online recovery without a button, prompt or lost draft OK",
    );
  } finally {
    await browser?.close();
    server.closeAllConnections();
    server.close();
  }
}
run(process.argv[2] || "chromium").catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

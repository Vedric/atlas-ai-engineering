// Optional browser regression suite. No dependency is served to learners.
const { strict: assert } = require("node:assert");
const { once } = require("node:events");
const { chromium, firefox, webkit } = require("playwright");

// Start from a browser navigation. Firefox can detach a Playwright goto
// during the opener-policy process change on the first isolated document.
async function visit(page, url) {
  if (
    page.url() !== "about:blank" ||
    page.context().browser().browserType().name() !== "firefox"
  )
    return page.goto(url);
  await Promise.all([
    page.waitForURL(url),
    page.evaluate((destination) => {
      location.assign(destination);
    }, url),
  ]);
  assert.equal(page.url(), url);
}

async function checkPath(page, base, lang) {
  const go = async (route, target) => {
    await visit(page, base + "?lang=" + lang + "#" + route);
    await page.locator(target).first().waitFor();
  };
  const button = (selector) => page.locator(selector).first();
  const saved = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem("atlas-ia-v1")));
  await go("", ".prologue");
  await go("parcours", ".prologue");
  await button(".entryLinks button").click();
  for (let i = 0; i < 3; i++) {
    await button('[data-topic="' + i + '"]').click();
    await button("[data-go]").click();
    assert.equal(await page.locator(".museumCase p").count(), 2);
    await button("[data-go]").click();
    const label = await button(
      ".museumCase small:nth-of-type(2)",
    ).textContent();
    assert.equal(
      label,
      i === 2
        ? lang === "fr"
          ? "Preuve manquante"
          : "No evidence"
        : (lang === "fr" ? "Fiche " : "Passage ") + (i === 0 ? "A" : "B"),
    );
    await button("[data-go]").click();
  }
  await button(".bookEnd .openBook").click();
  await button(".hero").waitFor();
  assert.equal(new URL(page.url()).hash, "#modules");
  assert.deepEqual((await saved())?.readLessons || [], []);
  await go("expert/1", "[data-concept]");
  await button("header .brand").click();
  await button(".prologue").waitFor();
  assert.equal(
    await button(".entryLinks .openBook").getAttribute("href"),
    "#expert/1",
  );
  await go("debutant/0", "[data-concept]");
  await page.evaluate(() => document.fonts.ready);
  // Exercise a controlled reload after installation. Interrupted installation
  // and replacement of a live worker are covered separately in check-updates.
  await page.waitForFunction(
    () => navigator.serviceWorker.controller?.state === "activated",
  );
  await button("[data-concept]").press("ArrowRight");
  // Use the same in-page reload as the updater. This also keeps the
  // same-origin opener policy in place across Firefox process changes.
  await Promise.all([
    page.waitForEvent("load"),
    page.evaluate(() => {
      location.reload();
    }),
  ]);
  await button('[data-concept="2"][aria-pressed=true]').waitFor();
  await button('[data-concept="2"]').press("End");
  await button('[data-concept="3"][aria-pressed=true]').waitFor();
  await button(".finePoint summary").click();
  await button('[data-view="flow"]').click();
  await button('.archNodes [data-point="2"][aria-pressed=true]').waitFor();
  await button(".flowSlot [data-view=course]").click();
  await button('[data-concept="3"][aria-pressed=true]').waitFor();
  await button(".optionalMenu summary").click();
  await button('.exerciseLinks [data-frame="4"]').click();
  await button('[data-guess="true"]').click();
  await button(".trailLine [data-frame]").click();
  await button('[data-concept="3"][aria-pressed=true]').waitFor();
  assert.deepEqual((await saved()).readLessons, []);
  await go("carte", "#destination");
  const routes = await page
    .locator("#destination option")
    .evaluateAll((items) => items.map((item) => item.value));
  assert.equal(new Set(routes).size, 32);
  for (const route of routes) {
    await go(route, ".conceptNodes");
    await page.evaluate((route) => {
      function visible(selector) {
        const element = document.querySelector(selector);
        if (!element?.checkVisibility())
          throw Error(route + " missing " + selector);
        return element;
      }
      function checkLayout() {
        const root = document.documentElement;
        if (root.scrollWidth > root.clientWidth + 1)
          throw Error(route + " overflows the viewport");
        const ids = [...document.querySelectorAll("[id]")].map(
          (node) => node.id,
        );
        if (ids.length !== new Set(ids).size)
          throw Error(route + " contains duplicate IDs");
      }
      if (
        document.querySelector(
          ".optionalMenu[open],.practiceOnly:not([hidden])",
        )
      )
        throw Error(route + " shows practice on entry");
      for (const i of [1, 2, 3]) {
        visible("#concept-" + i + " .chapterText");
        visible("#concept-" + i + " .appliedStep");
      }
      const math = document.querySelector(".mathRecall");
      if (math) {
        if (math.open) throw Error(route + " math should be optional");
        visible("[data-equation]").click();
        visible(".mathRecall[open] math");
        checkLayout();
        visible(".mathRecall summary").click();
      }
      const answers = new Set();
      for (const i of [0, 1]) {
        visible('[data-decision="' + i + '"]').click();
        answers.add(visible("#decisionResult").dataset.correct);
      }
      if (!answers.has("true") || !answers.has("false"))
        throw Error(route + " incorrect feedback");
      visible("[data-experiment]").click();
      visible(".lessonCode[open] pre code");
      visible(".lessonCode .pyHelp summary").click();
      checkLayout();
      visible(".lessonCode>summary").click();
      visible('[data-stream="2"]').click();
      visible('.archNodes [data-point="1"][aria-pressed=true]');
      visible('.flowSlot [data-view="course"]').click();
      for (let i = 1; i <= 3; i++) {
        visible('[data-concept="' + i + '"]').click();
        visible('[data-panel="' + i + '"] .explainWhy');
        visible(".finePoint summary").click();
        checkLayout();
        visible('[data-view="flow"]').click();
        visible(
          '.archNodes [data-point="' + (i - 1) + '"][aria-pressed="true"]',
        );
        checkLayout();
        visible('.flowSlot [data-view="course"]').click();
        visible('[data-concept="' + i + '"][aria-pressed=true]');
      }
      visible(".conceptActions .btn").click();
      if (visible(".continueLesson a").hash === location.hash)
        throw Error(route + " links back to itself");
      checkLayout();
      visible(".optionalMenu summary").click();
      visible('.exerciseLinks [data-frame="5"]').click();
      for (let step = 0; step < 3; step++) {
        visible("#lesson-part-1 li[aria-current] .traceValue");
        checkLayout();
        if (step < 2) visible("#lesson-part-1 .btn").click();
      }
      visible(".changeCondition summary").click();
      visible(".changeCondition p");
      checkLayout();
      visible("#lesson-part-1 .trailActions .link").click();
      visible("#lesson-part-1 li:nth-child(2)[aria-current]");
      visible(".trailLine [data-frame]").click();
      visible(".courseSummary");
    }, route);
  }
  // Fieldwork is optional, cannot alter lesson credit, and remains readable
  // when the viewport is narrow. Each result is tested in the rendered page.
  await go("ateliers", ".fwCatalogue");
  assert.equal(await page.locator(".fwCard").count(), 32);
  const workshopLinks = await page.locator(".fwCard h3 a").evaluateAll(
    links => links.map(a => a.hash.slice(1)),
  );
  for (const route of workshopLinks) {
    await go(route, ".fwWorkshop");
    const radios = page.locator('input[name=fwScenario]');
    assert.equal(await radios.count(), 3);
    for (let i=0;i<3;i++) {
      await radios.nth(i).check();
      assert.ok((await page.locator("#fwMetrics").innerText()).length > 0);
      assert.doesNotMatch(await page.locator("#fwMetrics").innerText(), /NaN|Infinity|undefined/);
    }
    await page.locator(".fwComparison summary").click();
    assert.ok(await page.locator(".fwCompare table").isVisible());
    assert.equal(await page.locator(".fwLessonHero").evaluate(el=>getComputedStyle(el).position), "static");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1), route);
  }
  for (const lang of ["python","js","sql"]) {
    await go("studio/"+lang+"-6", "#pyInput");
    await button("#checkCode").click();
    await button("#consolePy[data-state=error]").waitFor({timeout:18000});
    await button(".solution summary").click();
    await button("#pyInput").fill(await button(".solution pre code").textContent());
    await button("#checkCode").click();
    await button("#consolePy[data-state=done]").waitFor({timeout:18000});
    assert.match(await button("#runState").innerText(), /4 \/ 4/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
  }
  await go("operations", ".opsCards");
  assert.equal(await page.locator(".opsCard").count(), 6);
  assert.equal(await page.locator(".opsCard[data-domain]").count(), 6);
  const exercises = {aegis:[1,2,0],hermes:[0,1,2],themis:[1,2,1],prometheus:[0,1,2],apollo:[1,2,1],argos:[2,1,2]};
  for (const [id,answers] of Object.entries(exercises)) {
    await go("operations/"+id,".opsStage");
    for (let n=0;n<5;n++) {
      await button(`[data-ops-node="${n}"]`).click();
      assert.equal(await button(`[data-ops-node="${n}"]`).getAttribute("aria-pressed"),"true");
      assert.ok((await button("#opsFlowNote").innerText()).length>50);
    }
    for (const answer of answers) {
      assert.equal(await button("#opsCommit").isEnabled(),false);
      await page.locator('input[name="opsChoice"]').nth(answer).check();
      await button("#opsCommit").click();
      assert.equal(await button(".opsFeedback").getAttribute("data-grade"),"2");
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),id);
      await button("#opsNext").click();
    }
    assert.equal(await button(".opsReviewHeader").getAttribute("data-passed"),"true");
    assert.match(await button(".opsReviewStats").innerText(),/6 \/ 6/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),id);
  }
  await go("operations", ".opsCards");
  assert.equal(await page.locator('.opsStatus[data-status="2"]').count(),6);
  await go("forge", ".forgeCards");
  assert.equal(await page.locator(".forgeCard").count(), 6);
  for (const id of Object.keys(exercises)) {
    await go("forge/"+id, ".forgeDesk");
    assert.ok(await page.evaluate(()=>{
      const nav=document.querySelector(".forgeExplorer nav").getBoundingClientRect();
      return [...document.querySelectorAll(".forgeExplorer nav button")].every(b=>{const r=b.getBoundingClientRect();return r.left>=nav.left-1&&r.right<=nav.right+1&&r.width>=100;});
    }),"File explorer must remain inside its grid");

    assert.equal(await button("#forgeCanary").isEnabled(), false);
    await button("#forgeBaseline").click();
    await page.waitForSelector('#forgeRunStatus[data-state="failed"]');
    assert.ok(await page.locator('.forgeSuite[data-suite-state="failed"]').count());
    await button("#forgeResultsEdit").click();
    await button(".forgeSolution summary").click();
    await button("#forgeUseSolution").click();
    await button("#forgeVerify").click();
    await page.waitForSelector('#forgeGate[data-state="ready"]');
    assert.equal(await page.locator('.forgeSuite[data-suite-state="passed"]').count(), 4);
    await button("#forgeResultsRelease").click();
    await button("#forgeCanary").click();
    await page.waitForSelector('#forgeGate[data-state="released"]');
    await button("#forgeRollback").click();
    assert.equal(await button("#forgeGate").getAttribute("data-state"), "ready");
    await button("#forgeResultsEdit").click();
    await button("#pyInput").fill("# changed");
    assert.equal(await button("#forgeCanary").isEnabled(), false);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),id);
  }
  await go("forge", ".forgeCards");
  assert.equal(await page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem("atlas-forge-progress-v1"))).length),6);
  await go("ressources", ".fwCatalogue");
  assert.equal(await page.locator(".fwFeatureCard").count(), 11);
  const progress = await saved();
  assert.deepEqual(progress.readLessons.sort(), routes.sort());
  for (const key of ["done", "projects", "academy", "cloud"])
    assert.deepEqual(progress[key], []);
  await go("paths", "#track");
  const paths = await page.locator("#track option").count();
  assert.equal(paths, 7);
  for (let index = 0; index < paths; index++) {
    await page.selectOption("#track", { index });
    assert.ok(
      await button(".boardProgress progress").evaluate(
        (bar) => bar.value === bar.max && bar.max > 0,
      ),
    );
  }
  await go("expert/1", ".finePoint");
  await button(".finePoint summary").click();
  await button(".evidence").waitFor();
  await button("[data-experiment]").click();
  await button(".lessonCode .btn").click();
  await button("#pyInput").waitFor();
  for (const [tokens, expected] of [
    [4096, "512"],
    [4352, "544"],
  ]) {
    const src = await button("#pyInput").inputValue();
    assert.ok(src.includes("tokens = "));
    await button("#pyInput").fill(src.replace("4096", String(tokens)));
    await button("#runPy").click();
    await button("#consolePy[data-state=done]").waitFor({ timeout: 18000 });
    assert.equal((await button("#pyResult").textContent()).trim(), expected);
  }
  await button('.codeEditor a[href="#expert/1"]').click();
  await button(".conceptNodes").waitFor();
}

async function checkRecovery(browser, base, errors) {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  try {
    const pages = await Promise.all([context.newPage(), context.newPage()]);
    const lessons = ["debutant/0", "expert/1"];
    await Promise.all(
      pages.map(async (page, i) => {
        page.on("pageerror", (err) => errors.push([page.url(), err.message]));
        await visit(page, base + "?lang=fr#" + lessons[i]);
        await page.locator(".conceptNodes").waitFor();
      }),
    );
    for (const page of pages) {
      await page.locator('[data-concept="3"]').click();
      await page.locator(".conceptActions .btn").click();
      await page.locator(".courseSummary").waitFor();
    }
    await pages[0].goto(base + "?lang=fr#module/0");
    await pages[0].locator(".conceptNodes").waitFor();
    assert.deepEqual(
      await pages[0].evaluate(() =>
        JSON.parse(localStorage.getItem("atlas-ia-v1")).readLessons.sort(),
      ),
      lessons,
    );
  } finally {
    await context.close();
  }
  for (const mode of ["corrupt", "denied", "full"]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.on("pageerror", (err) => errors.push([page.url(), err.message]));
    await page.addInitScript((mode) => {
      if (mode === "corrupt") localStorage.setItem("atlas-ia-v1", "{");
      if (mode === "denied")
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new DOMException("Blocked", "SecurityError");
          },
        });
      if (mode === "full")
        Storage.prototype.setItem = () => {
          throw new DOMException("Full", "QuotaExceededError");
        };
    }, mode);
    await visit(page, base + "?lang=en#module/0");
    await page.locator('[data-concept="3"]').click();
    await page.locator(".conceptActions .btn").click();
    await page.locator(".courseSummary").waitFor();
    await page.locator('[data-do="profile"]').first().click();
    await page.locator(".progressPanel").waitFor();
    assert.deepEqual(errors, []);
    await page.close();
  }
}
async function run(name) {
  const engine = { chromium, firefox, webkit }[name];
  assert.ok(engine?.launch, "Choose chromium, firefox or webkit");
  const { makeServer } = await import("./server.mjs");
  const server = makeServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port + "/";
  const errors = [];
  let browser;
  try {
    browser = await engine.launch({
      executablePath: process.env.BROWSER_PATH || undefined,
    });
    for (const [lang, width, colorScheme] of [
      ["fr", 320, "dark"],
      ["en", 1280, "light"],
      ["fr", 768, "light"],
    ]) {
      const page = await browser.newPage({
        viewport: { width, height: 820 },
        colorScheme,
        reducedMotion: "reduce",
      });
      page.on("pageerror", (err) => errors.push([page.url(), err.message]));
      page.on("response", (response) => {
        if (response.status() >= 400)
          errors.push([response.url(), response.status()]);
      });
      await checkPath(page, base, lang);
      if (name === "chromium") {
        await page.waitForFunction(
          () => navigator.serviceWorker.controller !== null,
        );
        await page.context().setOffline(true);
        await page.reload();
        await page.locator(".conceptNodes").waitFor();
        await page.goto(base + "?lang=" + lang + "#module/0");
        await page.locator(".conceptNodes").waitFor();
        assert.equal(
          await page.evaluate(
            () =>
              JSON.parse(localStorage.getItem("atlas-ia-v1")).readLessons
                .length,
          ),
          32,
        );
      }
      assert.deepEqual(errors, []);
      console.log(
        name,
        browser.version(),
        lang,
        width,
        "32 lessons, 7 paths OK",
      );
      await page.close();
    }
    await checkRecovery(browser, base, errors);
    console.log(name, "Parallel tabs and storage recovery OK");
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

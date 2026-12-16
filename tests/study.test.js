const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "../docs");
const js = fs.readFileSync(path.join(root, "scripts/study.js"), "utf8");

test("The study rooms load before routing and both files work offline", () => {
  const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  for (const asset of ["scripts/study.js", "study.css"]) {
    assert.ok(page.includes("./" + asset));
    assert.ok(sw.includes('"' + asset + '"'));
    assert.ok(page.indexOf(asset) < page.indexOf("scripts/atlas.js"));
  }
});

// Minimal host for the room actions. Timers never sleep in these tests.
function room() {
  const handlers = {},
    timers = new Set(),
    elements = new Map();
  const element = (key) => {
    if (!elements.has(key))
      elements.set(key, {
        focus() {},
        querySelectorAll: () => [],
        insertAdjacentHTML() {},
      });
    return elements.get(key);
  };
  const main = element("main"),
    state = { votes: {} };
  const item = {
    i: 0,
    id: 0,
    q: "Why?",
    a: "Because.",
    t: "Cache",
    d: "Definition",
    x: "Case",
    note: "Limit",
  };
  const study = vm.runInNewContext(js + "\nStudy", {
    main,
    state,
    $: element,
    tr: (fr) => fr,
    e: String,
    fold: (x) => x.toLowerCase(),
    qs: [item],
    terms: [item],
    course: [{ title: "RAG" }],
    colors: ["blue"],
    art: ["art.webp"],
    document: { addEventListener: (name, fn) => (handlers[name] = fn) },
    window: { scrollTo() {} },
    performance: { now: () => 1000 },
    setInterval(fn) {
      timers.add(fn);
      return fn;
    },
    clearInterval(fn) {
      timers.delete(fn);
    },
    entrances: null,
    reduced: () => true,
    I: () => "",
    field: () => "",
    topicSelect: () => "",
    moveTo() {},
    save() {},
  });
  const click = (study) =>
    handlers.click({ target: { closest: () => ({ dataset: { study } }) } });
  return { study, click, main, timers, state, element };
}

test("Interview timing stops on reveal and navigation. Only a revealed answer can be rated", () => {
  const { study, click, timers, main, state } = room();
  study.open(false, "q0");
  click("start");
  study.markQuestion(0, 3);
  assert.deepEqual(state.votes, {});
  click("time");
  assert.equal(timers.size, 1);
  study.reveal();
  assert.equal(timers.size, 0);
  study.markQuestion(0, 2);
  assert.equal(state.votes[0], "À revoir");
  assert.match(main.innerHTML, /0\/1/);
  click("retry");
  assert.match(main.innerHTML, /Why\?/);
  click("time");
  study.stop();
  assert.equal(timers.size, 0);
});

test("Flashcards keep their own review set and preserve interview ratings", () => {
  const { study, click, element, state, main } = room();
  state.votes[0] = "À revoir";
  study.open(true);
  click("start");
  assert.doesNotMatch(main.innerHTML, /Definition/);
  study.reveal();
  assert.match(element("#corr").innerHTML, /Definition/);
  click("again");
  click("retry");
  study.reveal();
  click("know");
  assert.match(main.innerHTML, /1\/1/);
  assert.deepEqual(state.votes, { 0: "À revoir" });
});

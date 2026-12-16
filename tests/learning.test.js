const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const load = (key) =>
  fs.readFileSync(path.join(__dirname, "../docs/scripts", key + ".js"), "utf8");
const sources = ["course", "cloud", "tools", "films", "learning"]
  .map(load)
  .join("\n");
function suite(EN = false) {
  const state = {
    done: [],
    visited: [],
    cloud: [],
    projects: [],
    current: null,
    last: null,
    track: 0,
    seen: [],
  };
  return vm.runInNewContext(
    sources + ";({Learn,Toolkit,Films,course,logos,state})",
    {
      tr: (fr, en) => (EN ? en : fr),
      EN,
      state,
      Math,
      Path2D: class {},
      AtlasMetrics: require("../docs/scripts/metrics.js"),
    },
  );
}
test("Each module mark teaches a concrete use in both languages", () => {
  for (const lang of [false, true]) {
    const { Toolkit, course, logos } = suite(lang);
    assert.equal(Toolkit.items.length, 20);
    assert.equal(new Set(Toolkit.items.map((x) => x.id)).size, 20);
    assert.deepEqual(
      new Set(Toolkit.items.map((x) => x.key)),
      new Set([...Object.keys(logos), "aws", "azure", "gcp"]),
    );
    for (const item of Toolkit.items) {
      assert.match(item.source, /^https:\/\//);
      for (const name of [
        "role",
        "when",
        "input",
        "operation",
        "result",
        "benefit",
        "limit",
        "check",
      ]) {
        assert.ok(item[name].length >= 20, item.name + " " + name);
        assert.doesNotMatch(item[name], /[\u2013\u2014]/);
      }
    }
    course.forEach((m) => m.logos.forEach((k) => assert.ok(Toolkit.byKey(k))));
  }
});
test("A path has ordered, unique and reachable credits at every level", () => {
  const { Learn, state } = suite();
  assert.equal(Learn.next(), "module/3");
  assert.equal(Learn.stats().total, 15);
  Learn.plans.forEach(([, , groups], i) => {
    state.track = i;
    const all = groups.flat();
    assert.equal(groups.length, 3);
    assert.ok(groups.every((g) => g.length));
    assert.equal(new Set(all).size, all.length);
    for (const key of all) assert.equal(Learn.keyOf(Learn.route(key)), key);
  });
});
test("A passed unit counts once, projects need three decisions, path changes retain work", () => {
  const { Learn, state } = suite();
  Learn.restore({
    track: 99,
    seen: ["bad", "module/0", "module/0"],
    current: "javascript:",
  });
  assert.equal(state.track, 0);
  assert.deepEqual([...state.seen], ["module/0"]);
  state.done = [3, 3, 4];
  state.projects = [0, 1, 1];
  assert.equal(Learn.next(), "project/0");
  assert.equal(Learn.stats().passed, 2);
  state.projects.push(2);
  assert.equal(Learn.stats().percent, 20);
  state.current = "cloud/aws";
  assert.equal(Learn.next(), "cloud/aws");
  state.track = 4;
  assert.equal(Learn.stats().passed, 2);
  state.cloud = [0, 1, 2];
  state.done = Array.from({ length: 9 }, (_, i) => i);
  state.projects = state.done;
  for (let i = 0; i < Learn.plans.length; i++) {
    state.track = i;
    assert.equal(Learn.stats().percent, 100);
    assert.equal(Learn.next(), "entretiens");
  }
});
test("Nine decisions have a single keyed choice and an explanation in each language", () => {
  for (const lang of [false, true]) {
    const { Learn } = suite(lang);
    assert.equal(Learn.projects.length, 3);
    for (const p of Learn.projects) {
      assert.equal(p.decisions.length, 3);
      for (const [q, opts, right, why] of p.decisions) {
        assert.equal(new Set(opts).size, 3);
        assert.ok(opts[right] && q.length && why.length > 45);
      }
    }
  }
});
test("The twelve films have six addressable scenes and render at chapter boundaries", () => {
  const { Films } = suite();
  const gradient = { addColorStop() {} };
  const ctx = new Proxy(
    { measureText: (text) => ({ width: text.length * 38 }), globalAlpha: 1 },
    { get: (obj, k) => obj[k] ?? (() => gradient) },
  );
  assert.equal(new Set(Films.ids).size, 12);
  assert.equal(Films.info("invalid"), null);
  for (const lang of [false, true])
    for (const id of Films.ids) {
      const f = Films.info(id, lang);
      assert.equal(f.chapters.length, 6);
      f.chapters.forEach(({ title, text, at }, j) => {
        assert.ok(text && title);
        assert.equal(Films.shot(at), j);
        assert.doesNotMatch(title + text, /[\u2013\u2014]/);
        for (const sec of [at, at + 1, at + 4.8])
          Films.paint(ctx, f, sec, lang);
      });
      assert.equal(Films.shot(Films.duration), 5);
    }
});
test("The optional soundtrack fits the clock and stays within the PCM range", () => {
  const { Films } = suite();
  const sample = Films.score(0);
  assert.equal(sample.length, Films.rate * Films.duration);
  assert.ok(sample.every((x) => Number.isFinite(x) && Math.abs(x) < 1));
  assert.ok(sample.some((x) => x > 0.07));
});
test("Every module has a unique, in-context tool decision using its actual marks", () => {
  for (const lang of [false, true]) {
    const { Learn, course } = suite(lang);
    assert.equal(Learn.drills.length, course.length);
    Learn.drills.forEach(([key, question, reason], i) => {
      assert.equal(course[i].logos.filter((k) => k === key).length, 1);
      assert.ok(question.length > 50 && reason.length > 100);
      assert.doesNotMatch(question + reason, /[\u2013\u2014]/);
    });
  }
});

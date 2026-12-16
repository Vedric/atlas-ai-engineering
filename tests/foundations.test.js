const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const metrics = require("../docs/scripts/metrics.js");

function load(en) {
  const sources = [
    "course",
    "academy",
    "learning",
    "cloud",
    "primers",
    "foundations",
  ]
    .map((s) =>
      fs.readFileSync(
        path.join(__dirname, "../docs/scripts", s + ".js"),
        "utf8",
      ),
    )
    .join("\n");
  return vm.runInNewContext(
    sources + ";({Primers, Foundations, Academy, Learn, course, Cloud})",
    {
      AtlasMetrics: metrics,
      EN: en,
      tr: (f, g) => (en ? g : f),
      I: () => "",
      e: (s) => String(s).replaceAll("<", "&lt;"),
    },
  );
}
test("Each lesson, provider and project has a distinct bilingual introduction and a separate practice problem", () => {
  const fr = load(false),
    en = load(true);
  const routes = [
    ...fr.Academy.lessons.keys(),
    ...fr.course.map((_, i) => "module/" + i),
    ...fr.Learn.projects.map((_, i) => "project/" + i),
    "cloud/aws",
    "cloud/azure",
    "cloud/gcp",
  ];
  assert.equal(routes.length, 32);
  const titles = new Set(),
    answers = new Set();
  for (const { Foundations } of [fr, en]) {
    for (const route of routes) {
      const html = Foundations.render(route);
      assert.match(html, /aria-labelledby="basics-title"/, route);
      titles.add(html.match(/<h2[^>]*>([^<]+)<\/h2>/)[1]);
      assert.equal((html.match(/<dt>/g) || []).length, 2, route);
      assert.equal((html.match(/<dd>/g) || []).length, 2, route);
      assert.equal((html.match(/<li>/g) || []).length, 3, route);
      for (const [, name] of html.matchAll(/<dt>([^<]+)<\/dt>/g))
        assert.ok(Foundations.keywords(route).includes(name), name);
      assert.match(html, /<label for="basics-draft">[^<]+\?<\/label>/, route);
      assert.match(html, /<details><summary>.*<\/summary><p>/, route);
      answers.add(html.match(/<\/summary><p>([^<]+)<\/p>/)[1]);
      assert.doesNotMatch(
        html,
        /undefined|NaN|[\u2013\u2014]|<script|\sonclick=|<details open/,
      );
    }
    for (const route of [
      "module/404",
      "debutant",
      "cloud",
      "__proto__",
      "constructor",
    ]) {
      assert.equal(Foundations.render(route), "");
      assert.equal(Foundations.keywords(route), "");
    }
  }
  assert.equal(titles.size, 2 * routes.length);
  assert.equal(answers.size, 2 * routes.length);
});
test("Worked examples agree with Atlas simulators at the stated inputs", () => {
  const { Academy, Foundations } = load(false);
  const check = (route, inputs, values) => {
    const actual = Academy.lessons.get(route).calc(...inputs);
    assert.equal(actual.length, values.length);
    actual.forEach((v, i) =>
      assert.ok(
        Math.abs(v - values[i]) < 0.005,
        route + " result " + i + " got " + v,
      ),
    );
  };
  check("debutant/2", [8], [70, 50]);
  check("debutant/3", [50, 15], [40, 80, 65]);
  check("debutant/4", [320, 400], [848, 176, 0]);
  check("expert/0", [120, 100], [7200, 6000, 1200]);
  check("expert/1", [4096, 12], [17.9, 6, 23.9, 24]);
  check("expert/1", [4096, 13], [17.9, 6.5, 24.4, 24]);
  const extra = metrics.memory(8, 16, 4096 + 256, 12, 3);
  assert.equal((extra.kv - 6) * 1024, 384);
  assert.ok(extra.total > 24);
  assert.match(Foundations.render("expert/1"), /384 Mio/);
  check("expert/2", [30, 2], [120, 60, 60]);
  check("expert/3", [4, 10], [10, 7, 17]);
  check("expert/6", [5, 8], [1, 8, 1.35]);
  check("expert/7", [60, 45], [100, 105, 5]);
});

test("Every route opens on an explanation with three concepts before cases or practice", () => {
  const fr = load(false),
    en = load(true);
  const routes = [
    ...fr.Academy.lessons.keys(),
    ...fr.course.map((_, i) => "module/" + i),
    ...fr.Learn.projects.map((_, i) => "project/" + i),
    "cloud/aws",
    "cloud/azure",
    "cloud/gcp",
  ];
  const statements = new Set();
  for (const lang of [fr, en]) {
    const { Primers, Foundations } = lang;
    assert.deepEqual(new Set(Object.keys(Primers)), new Set(routes));
    for (const route of routes) {
      const intro = Primers[route],
        html = Foundations.render(route);
      assert.equal(intro.truth, fr.Primers[route].truth);
      if (intro.review) {
        assert.ok(routes.includes(intro.review));
        assert.notEqual(intro.review, route);
      }
      assert.equal(typeof intro.truth, "boolean");
      assert.match(intro.question, /\?$/);
      assert.equal(intro.points.length, 3);
      assert.equal(new Set(intro.points.map(([k]) => k)).size, 3);
      for (const [name, meaning] of intro.points) {
        assert.ok(Foundations.keywords(route).includes(name));
        assert.ok(meaning.length > 45, route + " " + name);
      }
      assert.ok(intro.lead.length > 60);
      assert.ok(intro.why.length > 45);
      statements.add(intro.statement);
      assert.doesNotMatch(JSON.stringify(intro), /[\u2013\u2014<>]/);
      assert.match(
        html,
        /id="lesson-part-0" class="firstRead" aria-labelledby="ideaTitle">/,
      );
      assert.match(
        html,
        /id="lesson-part-1" aria-labelledby="basics-title" hidden>/,
      );
      assert.match(
        html,
        /id="lesson-part-2" aria-labelledby="activityTitle" hidden>/,
      );
      const start = html.split('id="lesson-part-1"')[0];
      assert.doesNotMatch(start, /<textarea|<ol |class="basicsBody"/);
      assert.equal((start.match(/data-word="\d+"/g) || []).length, 4);
      assert.equal((start.match(/data-guess="/g) || []).length, 2);
      assert.equal(Foundations.keywords(route).includes(intro.lead), true);
    }
  }
  assert.equal(statements.size, 2 * routes.length);
});

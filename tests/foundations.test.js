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
    "pathway",
    "visuals",
    "depth",
    "tools",
    "mechanisms",
    "chapters",
    "recall",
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
    sources +
      ";({Chapters, Decisions, Recall, Primers, LessonDepth, ToolDepth, Threads, ConceptFlow, ModelGuide, TicketDemo, Foundations, Academy, Learn, course, Cloud})",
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
      assert.equal((html.match(/<li hidden>/g) || []).length, 3, route);
      for (const [, name] of html.matchAll(/<dt>([^<]+)<\/dt>/g))
        assert.ok(Foundations.keywords(route).includes(name), name);
      assert.match(html, /<label for="basics-draft">[^<]+\?<\/label>/, route);
      assert.match(html, /<details><summary>.*<\/summary><p>/, route);
      answers.add(
        html
          .split('class="basicsTry"')[1]
          .match(/<\/summary><p>([^<]+)<\/p>/)[1],
      );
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
      assert.equal((start.match(/data-panel="\d+"/g) || []).length, 4);
      assert.equal((start.match(/data-guess="/g) || []).length, 2);
      assert.equal(Foundations.keywords(route).includes(intro.lead), true);
    }
  }
  assert.equal(statements.size, 2 * routes.length);
});
test("Every lesson leads with three illustrated concepts, keeping cases and practice optional", () => {
  for (const en of [false, true]) {
    const { Threads, ConceptFlow, Foundations, Primers } = load(en);
    assert.deepEqual(Object.keys(Threads).sort(), Object.keys(Primers).sort());
    for (const [route, thread] of Object.entries(Threads)) {
      const html = Foundations.render(route);
      assert.equal(thread.links.length, 3, route);
      assert.match(thread.question, /\?$/);
      assert.ok(thread.purpose.length > 60, route);
      const primary = html.split('class="optionalZone"')[0];
      assert.ok(primary.includes(Primers[route].question), route);
      assert.ok(!primary.includes(thread.question), route);
      assert.ok(html.includes(thread.question), route);
      assert.equal((primary.match(/data-concept="/g) || []).length, 3);
      assert.equal((primary.match(/viewBox="0 0 90 44"/g) || []).length, 3);
      assert.doesNotMatch(primary, /data-guess=|data-practice=|<textarea/);
      const visual = ConceptFlow.get(route);
      assert.equal(visual.captions.length, 3);
      assert.ok(
        visual.essential.length > 40 && visual.detail.length > 70,
        route,
      );
      assert.ok(Foundations.keywords(route).includes(visual.detail));
      assert.ok(html.includes('data-view="flow"'));
      for (const link of thread.links) {
        assert.ok(link.length > 40, route);
        assert.ok(Foundations.keywords(route).includes(link));
      }
      const index = html.split('class="exerciseLinks"')[1].split("</div>")[0];
      assert.deepEqual(
        [...index.matchAll(/data-frame="(\d+)"/g)].map((m) => Number(m[1])),
        [4, 5, 8],
      );
      for (const pos of [5, 6, 7])
        assert.ok(Foundations.frameName(route, pos).endsWith(pos - 4 + "/3"));
      assert.match(html, /class="modelFold"/);
    }
  }
});
test("The model guide distinguishes six outputs and illustrates the boundary at five tickets", () => {
  for (const en of [false, true]) {
    const { ModelGuide } = load(en);
    assert.equal(new Set(ModelGuide.tasks.map((t) => t[1])).size, 6);
    assert.equal(new Set(ModelGuide.tasks.map((t) => t[2])).size, 6);
    assert.equal(ModelGuide.help().match(/data-task=/g).length, 6);
    for (const [x, expected] of [
      [0, [2, 8, 2]],
      [5, [12, 8, 12]],
      [6, [14, 20, 15]],
      [8, [18, 20, 21]],
      [12, [26, 20, 33]],
    ]) {
      assert.deepEqual([...ModelGuide.estimates(x)], expected);
    }
  }
});
test("The ticket perceptron updates active weights on mistakes, then freezes them for unseen examples", () => {
  for (const lang of [false, true]) {
    const rows = load(lang).TicketDemo.trace();
    assert.deepEqual(
      Array.from(rows, (r) => r.score),
      [0, 1, -1, 2, 0, 2],
    );
    assert.deepEqual(
      Array.from(rows, (r) => r.adjustment),
      [1, -1, 1, 0, 0, 0],
    );
    for (const r of rows.slice(3)) {
      assert.deepEqual([...r.before], [1, 1, -1, 0]);
      assert.deepEqual([...r.before], [...r.after]);
    }
    assert.notEqual(rows.at(-1).truth, rows.at(-1).predicted);
  }
});

test("Concept figures use a consistent scale and match simulator magnitudes in both languages", () => {
  for (const en of [false, true]) {
    const { ConceptFlow, Primers } = load(en);
    let count = 0;
    for (const route of Object.keys(Primers)) {
      const fig = ConceptFlow.evidence(route);
      if (!fig) continue;
      count++;
      for (const [, value] of fig.matchAll(/value="([\d.]+)" max="1"/g)) {
        assert.ok(+value >= 0 && +value <= 1, route);
      }
      assert.match(fig, /<progress aria-label=/);
    }
    assert.equal(count, 9);
    assert.match(
      ConceptFlow.evidence("expert/1"),
      /4096 tokens<\/span><b>512 Mi/,
    );
    assert.match(ConceptFlow.evidence("module/5"), /0.0625/);
    assert.match(ConceptFlow.evidence("cloud/azure"), /2 \/ 62/);
  }
});

test("Each bilingual lesson explains three steps and tests a changed assumption", () => {
  const openings = new Set(),
    changes = new Set();
  for (const en of [false, true]) {
    const { Foundations, LessonDepth, Primers, ToolDepth } = load(en);
    assert.deepEqual(
      Object.keys(LessonDepth).sort(),
      Object.keys(Primers).sort(),
    );
    assert.equal(Object.keys(LessonDepth).length, 32);
    for (const [route, lesson] of Object.entries(LessonDepth)) {
      const html = Foundations.render(route);
      openings.add(lesson.opening);
      changes.add(lesson.change);
      assert.equal(lesson.reason.length, 3, route);
      assert.equal(lesson.landmarks.length, 3, route);
      assert.equal((html.match(/class="explainWhy"/g) || []).length, 3, route);
      assert.equal((html.match(/class="traceValue"/g) || []).length, 3, route);
      assert.match(html, /class="changeCondition" hidden/, route);
      assert.match(lesson.change, /\?$/, route);
      for (const field of [
        ...lesson.reason,
        ...lesson.landmarks,
        lesson.change,
        lesson.outcome,
      ]) {
        assert.ok(
          field.trim() && html.includes(field.replaceAll("<", "&lt;")),
          route + " " + field,
        );
      }
    }
    const kv = LessonDepth["expert/1"];
    const extraMiB = (128 * 512) / 1024;
    assert.ok(kv.outcome.includes(extraMiB + (en ? " MiB" : " Mio")));
    assert.ok(
      kv.outcome.includes(
        (extraMiB / 1024).toLocaleString(en ? "en" : "fr", {
          maximumFractionDigits: 4,
        }),
      ),
    );
    assert.equal(Object.keys(ToolDepth).length, 21);
    for (const topic of Object.values(ToolDepth)) {
      openings.add(topic.opening);
      assert.ok(topic.reason.trim() && topic.opening.trim());
    }
  }
  assert.equal(openings.size, 2 * (32 + 21));
  assert.equal(changes.size, 2 * 32);
});
test("Bilingual chapters, decisions and optional formulas cover the reader", () => {
  for (const en of [false, true]) {
    const { Foundations, Chapters, Decisions, Primers, Recall } = load(en);
    assert.equal(Object.keys(Recall.entries).length, 23);
    const questions = new Set(),
      headings = new Set();
    for (const route of Object.keys(Primers)) {
      const html = Foundations.render(route);
      const chapter = Chapters[route],
        decision = Decisions[route],
        math = Recall.entries[route];
      assert.equal(chapter.length, 3, route);
      for (const [title, first, second] of chapter) {
        headings.add(title);
        for (const paragraph of [first, second])
          assert.ok(paragraph.length > 80, route);
        assert.ok(Foundations.keywords(route).includes(title), route);
      }
      assert.equal(decision.items.length, 4, route);
      assert.ok([0, 1].includes(decision.correct));
      questions.add(decision.items[0]);
      assert.ok(
        html.includes('href="#studio/python-' + route.replace("/", "-") + '"'),
      );
      assert.equal(
        (html.match(/<math display="block">/g) || []).length,
        math ? 1 : 0,
      );
      if (math) {
        assert.ok([1, 2, 3].includes(math.chapter));
        assert.equal(math.copy.length, 3);
        assert.ok(math.copy[1].length > 70 && math.copy[2].length > 70);
        assert.ok(html.includes('class="mathRecall" id="lesson-equation">'));
      }
    }
    assert.equal(headings.size, 96);
    assert.equal(questions.size, 32);
  }
});

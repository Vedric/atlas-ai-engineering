const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const load = (key) =>
  fs.readFileSync(path.join(__dirname, "../docs/scripts", key + ".js"), "utf8");
const sources = [
  "course",
  "cloud",
  "mechanisms",
  "workbenches",
  "topics",
  "gateway",
  "architecture",
  "tools",
  "films",
  "studio",
  "connections",
  "academy",
  "guidance",
  "learning",
]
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
    sources +
      ";({Learn,Academy,Guidance,Connections,Toolkit,Films,course,logos,state,Mechanisms,Workbenches,Architecture,GatewayLab,gatewayTopics})",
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
    assert.equal(Toolkit.items.length, 21);
    assert.equal(new Set(Toolkit.items.map((x) => x.id)).size, 21);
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
  state.academy = Learn.plans.slice(5).flatMap((plan) => plan[2].flat());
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

test("All documented tools have an attributed, locally decodable image", () => {
  const { Connections, Toolkit } = suite();
  const figures = Connections.figures;
  const bundles = [0, 1].map(
    (n) =>
      new Map(
        fs
          .readFileSync(
            path.join(__dirname, "../docs/assets/views-" + n + ".txt"),
            "utf8",
          )
          .trim()
          .split(/\r?\n\r?\n/)
          .map((x) => {
            const [key, ...lines] = x.split(/\r?\n/);
            return [key, Buffer.from(lines.join(""), "base64")];
          }),
      ),
  );
  assert.equal(new Set(figures.map((f) => f.id)).size, 22);
  assert.deepEqual(
    new Set(figures.map((f) => f.key)),
    new Set(Toolkit.items.map((t) => t.key)),
  );
  for (const f of figures) {
    assert.match(f.href, /^https:\/\//);
    if (f.id === "litellm") {
      const png = fs.readFileSync(
        path.join(__dirname, "../docs/assets/litellm.png"),
      );
      assert.equal(png.toString("ascii", 1, 4), "PNG");
      assert.equal(png.readUInt32BE(16), 1280);
      continue;
    }
    const bytes = bundles[f.pack].get(f.id);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length);
  }
});
test("Six architecture cases connect all tools and keep progress independent", () => {
  for (const lang of [false, true]) {
    const { Connections, Toolkit, state, Learn, Films } = suite(lang);
    const cases = Connections.cases;
    assert.equal(cases.length, 6);
    const keys = new Set();
    cases.forEach((c) => {
      assert.ok(
        c.chain.length >= 3 && c.answers[c.answer] && c.why.length > 80,
      );
      assert.ok(Films.ids.includes(c.film));
      assert.equal(Toolkit.byKey(c.cloud).group, 3);
      keys.add(c.cloud);
      c.chain.forEach(([key, label, body]) => {
        keys.add(key);
        assert.ok(label && body.length > 70);
      });
      assert.doesNotMatch(JSON.stringify(c), /[\u2013\u2014]/);
    });
    assert.deepEqual(keys, new Set(Toolkit.items.map((t) => t.key)));
    Learn.restore({
      systems: [2, 0, 2, -1, "3", 6],
      voiceOff: "true",
      hideCC: true,
    });
    assert.deepEqual([...state.systems], [0, 2]);
    assert.equal(state.voiceOff, false);
    assert.equal(state.hideCC, true);
    assert.equal(Learn.stats().passed, 0);
  }
});
test("Narration, caption intervals and notation agree with the film clock", () => {
  const { Films } = suite();
  for (const lang of ["fr", "en"]) {
    Films.ids.forEach((id, i) => {
      const f = Films.info(id, lang === "en");
      let last = 0;
      for (const [from, to, line] of f.cues) {
        assert.ok(line && from >= last && from < to && to <= Films.duration);
        last = to;
      }
      f.chapters.forEach((chapter, j) => {
        const phrases = f.cues
          .filter(([t]) => Films.shot(t) === j)
          .map((x) => x[2]);
        assert.equal(phrases.join(" "), chapter.text);
        assert.ok(Films.notation(i, j, lang === "en"));
      });
      const file = path.join(
        __dirname,
        "../docs/assets/voice-" + lang + "-" + Math.floor(i / 3) + ".txt",
      );
      const clips = fs
        .readFileSync(file, "utf8")
        .trim()
        .split(/\r?\n\r?\n/);
      assert.equal(clips.length, 3);
      const track = Buffer.from(clips[i % 3], "base64");
      assert.equal(track.toString("ascii", 4, 8), "ftyp");
      const movie = track.indexOf("mvhd");
      assert.ok(movie > 0);
      const duration =
        track.readUInt32BE(movie + 20) / track.readUInt32BE(movie + 16);
      assert.ok(Math.abs(duration - Films.duration) < 0.1);
    });
  }
});
test("Fresh learners start at lesson one and saved credits never migrate between paths", () => {
  const { Learn, Academy, state } = suite();
  Learn.restore({});
  assert.equal(Learn.next(), "debutant/0");
  assert.equal(Learn.stats().total, 9);
  assert.equal(Learn.plans.length, 7);
  Learn.restore({
    track: 6,
    current: "expert/2",
    seen: ["expert/2", "bad"],
    academy: [
      "expert/0",
      "expert/0",
      "debutant/1",
      "module/0",
      true,
      "expert/9",
    ],
  });
  assert.equal(Learn.next(), "expert/2");
  assert.deepEqual([...state.academy], ["debutant/1", "expert/0"]);
  assert.equal(Learn.stats().passed, 1);
  assert.equal(Learn.stats().total, 8);
  state.track = 0;
  assert.equal(Learn.stats().passed, 0);
  assert.equal(Learn.next(), "module/3");
  assert.equal(Academy.lessons.size, 17);
});

test("Every bilingual experiment has a valid quiz, useful follow-up and finite boundary calculations", () => {
  const a = suite(),
    b = suite(true);
  for (const [key, u] of a.Academy.lessons) {
    const v = b.Academy.get(key);
    assert.ok(v && u.concept !== v.concept && u.brief !== v.brief);
    assert.equal(u.right, v.right);
    assert.ok(
      a.Learn.keyOf(u.to) !== undefined ||
        /^(schemas\/[0-8]|systems\/[0-5]|studio\/python-0|films\/memory)$/.test(
          u.to,
        ),
      u.to,
    );
    for (const item of [u, v]) {
      assert.equal(item.quiz.length, 4);
      assert.ok(item.quiz[item.right + 1]);
      assert.equal(new Set(item.quiz).size, 4);
      assert.doesNotMatch(JSON.stringify(item), /[\u2013\u2014]/);
      assert.ok(item.why.length > 45 && item.limit.length > 55);
    }
    const axes = u.inputs.map(([, lo, hi, step, init]) => [
      lo,
      hi,
      init,
      lo + step,
    ]);
    for (const p of axes[0])
      for (const q of axes[1] || [0]) {
        const values = u.calc(p, q);
        assert.equal(values.length, u.labels.length);
        assert.deepEqual([...values], [...v.calc(p, q)]);
        assert.ok(
          values.every(
            (x) => Number.isFinite(x) && x >= 0 && (!u.scale || x <= u.scale),
          ),
          key,
        );
        for (const item of [u, v])
          assert.doesNotMatch(
            item.explain(p, q),
            /NaN|Infinity|undefined|[\u2013\u2014]/,
          );
      }
  }
});
test("Worked examples and edge cases agree with the lab numbers", () => {
  const { Academy } = suite();
  const run = (i, ...args) => [...Academy.get("expert/" + i).calc(...args)];
  assert.deepEqual(run(0, 120, 100), [7200, 6000, 1200]);
  assert.deepEqual(run(0, 90, 100), [5400, 5400, 0]);
  assert.equal(run(1, 4096, 12)[2].toFixed(2), "23.90");
  assert.equal(run(1, 4096, 13)[2].toFixed(2), "24.40");
  assert.deepEqual(run(2, 20, 2), [120, 40, 40]);
  assert.deepEqual(run(3, 3, 12), [12, 9, 21]);
  assert.deepEqual(run(3, 3, 0), [0, 5, 5]);
  assert.deepEqual(run(3, 1, 25), [7, 12, 19]);
  assert.equal(run(5, 2, 10)[0], 120);
  assert.equal(run(6, 5, 8)[2], 1.35);
  assert.deepEqual(run(7, 80, 30), [100, 110, 10]);
  assert.deepEqual(
    [...Academy.get("debutant/8").calc(513, 128)],
    [640, 513, 127],
  );
  assert.deepEqual([...Academy.get("debutant/3").calc(50, 15)], [40, 80, 65]);
});
test("Cloud labs separate read-only CLI checks from local Terraform calculations", () => {
  const { Guidance } = suite();
  assert.equal(Guidance.cloudSteps.length, 3);
  assert.equal(Guidance.tf.length, 3);
  assert.equal(Guidance.exercises.length, 6);
  for (const config of Guidance.tf) {
    assert.match(config, /output "/);
    assert.doesNotMatch(
      config,
      /\b(resource|provider|data|module|backend|provisioner)\s+"/,
    );
  }
  for (const steps of Guidance.cloudSteps) {
    assert.equal(steps.length, 3);
    for (const [cmd, expected, help] of steps) {
      assert.doesNotMatch(
        cmd,
        /\b(create|delete|update|enable|invoke|apply|destroy)\b/i,
      );
      assert.ok(expected.length > 9 && help.length > 36);
    }
  }
});
test("The six preset pairs match their worked results, including the fourth-ranked RAG document", () => {
  const { Guidance } = suite();
  const M = require("../docs/scripts/metrics.js");
  const [rag, claims, threshold, gpu, agent, lora] = Guidance.exercises;
  assert.deepEqual(
    Array.from(rag, ([[k, rerank]]) => {
      const { r, order } = M.retrieval(k, Boolean(rerank));
      return [k, r, order.slice(0, k)];
    }),
    [
      [4, 2, [1, 2, 3, 4]],
      [4, 3, [2, 4, 1, 7]],
    ],
  );
  assert.deepEqual(
    Array.from(claims, ([v]) => {
      const hits = v.slice(0, 3).filter((n) => !n).length;
      return [
        hits,
        v.slice(0, 3).filter((n) => n !== 2).length + Number(v[3] > 0),
      ];
    }),
    [
      [2, 2],
      [3, 4],
    ],
  );
  assert.deepEqual(
    Array.from(threshold, ([[t, a, b]]) => {
      const [, fp, fn] = M.classify(t);
      return a * fp + b * fn;
    }),
    [39, 36],
  );
  assert.deepEqual(
    Array.from(gpu, ([[n, b, t, c, limit, r]]) =>
      Number((M.memory(n, [4, 8, 16][b], t, c, r).total - limit).toFixed(2)),
    ),
    [-0.1, 0.4],
  );
  assert.deepEqual(
    Array.from(agent, ([[access, price, approval, status]]) => [
      access,
      price > 100,
      approval,
      status,
    ]),
    [
      [0, true, 0, 0],
      [0, true, 1, 2],
    ],
  );
  assert.deepEqual(
    Array.from(
      lora,
      ([[d, r, p, l]]) => M.lora(1024 * 2 ** d, 2 ** (r + 1), p, l).add,
    ),
    [4194304, 8388608],
  );
});
test("The prerequisite map has a single starting point and no cycles, skips or dead links", () => {
  for (const en of [false, true]) {
    const { Learn, Academy, Architecture, Mechanisms, course } = suite(en);
    const all = [
      ...Academy.lessons.keys(),
      ...course.map((_, i) => "module/" + i),
      ...Learn.projects.map((_, i) => "project/" + i),
      "cloud/aws",
      "cloud/azure",
      "cloud/gcp",
    ];
    assert.deepEqual(new Set(Object.keys(Mechanisms)), new Set(all));
    for (const r of all) {
      const order = Architecture.ordered(r);
      assert.equal(order[0], "debutant/0", r);
      assert.equal(order.at(-1), r);
      assert.equal(new Set(order).size, order.length);
      for (const k of order) {
        assert.ok(Learn.title(Learn.keyOf(k)));
        for (const p of Mechanisms[k].requires) {
          assert.ok(
            order.includes(p) && order.indexOf(p) < order.indexOf(k),
            p + " to " + k,
          );
          assert.ok(Architecture.next(p).includes(k));
        }
      }
    }
  }
});
test("All 53 diagrams have three explained stages, two labeled exchanges and working catalog references", () => {
  const fr = suite(false),
    en = suite(true);
  for (const { Toolkit, Workbenches, Mechanisms } of [fr, en]) {
    assert.deepEqual(
      new Set(Object.keys(Workbenches)),
      new Set(Toolkit.items.map((t) => t.id)),
    );
    const unique = new Set();
    for (const [route, w] of Object.entries({
      ...Mechanisms,
      ...Workbenches,
    })) {
      assert.equal(w.steps.length, 3, route);
      w.steps.forEach((s, i) => {
        assert.ok(Toolkit.get(s.id), s.id);
        assert.ok(s.reason.length > 85, s.label);
        assert.ok(s.label.length > 2);
        if (i < 2) assert.ok(s.transfer?.length >= 3, s.label);
        else assert.equal(s.transfer, undefined);
        unique.add(s.reason);
      });
      assert.doesNotMatch(
        JSON.stringify(w),
        /[\u2013\u2014]|NaN|undefined(?![.])/,
      );
      if (w.quiz) {
        assert.ok(Mechanisms[w.base]);
        assert.ok(
          w.steps.some((s) => s.id === route),
          route,
        );
        assert.ok(
          w.quiz.answers[w.correct] && new Set(w.quiz.answers).size === 2,
        );
        assert.ok(w.quiz.feedback.length > 45 && w.quiz.expected.length > 45);
        assert.ok(w.code.length >= 40);
        if (w.language === "JSON") JSON.parse(w.code);
        assert.equal(fr.Workbenches[route].code, en.Workbenches[route].code);
        assert.equal(
          fr.Workbenches[route].correct,
          en.Workbenches[route].correct,
        );
      }
    }
    assert.equal(unique.size, 159);
  }
});
test("Virtual key, routing, cache and failover cases respect policy and deadlines", () => {
  const { GatewayLab, gatewayTopics, Toolkit, Learn, state } = suite();
  assert.equal(gatewayTopics.length, 6);
  const topics = gatewayTopics.flatMap((g) => g.topics);
  assert.equal(new Set(topics.map((t) => t.url)).size, 24);
  for (const t of topics) {
    assert.equal(new URL(t.url).hostname, "docs.litellm.ai");
    assert.ok(t.body.length > 115);
  }
  assert.equal(
    Toolkit.search().find((t) => t[2] === "tools/litellm")[0],
    "LiteLLM",
  );
  for (const ms of [0, 300, 649, 650, 651, 1500]) {
    for (const approved of [true, false]) {
      for (const [i, hits] of [
        1,
        0,
        approved && ms >= 650 ? 2 : 1,
        1,
        0,
      ].entries()) {
        const result = GatewayLab.decide(i, ms, approved);
        assert.equal(result.hits, hits);
        assert.equal(result.path.includes(4), hits === 2);
        assert.equal(result.path.includes(2), i === 4);
      }
    }
  }
  Learn.restore({ toolPass: ["litellm", "litellm", "bad", 42] });
  assert.deepEqual([...state.toolPass], ["litellm"]);
  assert.equal(Learn.stats().passed, 0);
});
test("A reading position is local to a known route and does not award credit", () => {
  const { Learn, state, Architecture } = suite();
  const steps = Object.fromEntries(
    Object.keys(suite().Mechanisms).map((r, i) => [r, (i % 8) + 1]),
  );
  Learn.restore({ reading: steps, mapGoal: "project/2" });
  assert.deepEqual({ ...state.reading }, steps);
  assert.equal(state.mapGoal, "project/2");
  assert.equal(Learn.stats().passed, 0);
  assert.equal(Architecture.ordered(state.mapGoal).at(-1), "project/2");
  Learn.restore({
    reading: {
      "debutant/1": 0,
      "expert/3": "2",
      "project/1": 1.5,
      "cloud/aws": 9,
      "module/2": 8,
      "module/10": 3,
      constructor: 2,
    },
    mapGoal: "__proto__",
  });
  assert.deepEqual({ ...state.reading }, { "module/2": 8 });
  assert.equal(state.mapGoal, null);
  Learn.restore({});
  assert.deepEqual({ ...state.reading }, {});
});

test("Reading alone completes all seven paths and never issues a quiz pass", () => {
  for (const lang of [false, true]) {
    const { Learn, state, Mechanisms } = suite(lang);
    const routes = Object.keys(Mechanisms);
    Learn.restore({
      readLessons: [...routes, ...routes, "__proto__", "module/19"],
    });
    assert.equal(state.readLessons.length, 32);
    for (const r of routes) {
      const key = Learn.keyOf(r);
      assert.equal(Learn.covered(key), true, r);
      assert.equal(Learn.done(key), false, r);
    }
    for (const [i] of Learn.plans.entries()) {
      state.track = i;
      assert.equal(Learn.stats().percent, 100);
    }
    Learn.restore({ track: 0, readLessons: ["module/3", "module/3"] });
    state.done = [3];
    assert.equal(Learn.stats().passed, 1);
    assert.equal(Learn.next(), "module/4");
    Learn.restore({ readLessons: "module/0" });
    assert.equal(state.readLessons.length, 0);
  }
});
test("Saving a second open tab keeps earned progress without changing the current goal", () => {
  const { Learn, state } = suite();
  Learn.restore({
    track: 5,
    current: "debutant/1",
    readLessons: ["debutant/0"],
    done: [1],
    mapGoal: "expert/1",
    projects: [0, 1],
  });
  for (let i = 0; i < 2; i++)
    Learn.mergeProgress({
      track: 0,
      current: "module/3",
      mapGoal: "module/3",
      projects: [1, 2, -1, 99],
      done: [3, "4", 12],
      cloud: [1, 3],
      academy: ["expert/0", "module/2"],
      systems: [2, 12],
      readLessons: ["expert/1", "debutant/0", "bad", false],
      toolPass: ["litellm", "missing"],
    });
  assert.equal(state.track, 5);
  assert.equal(state.current, "debutant/1");
  assert.equal(state.mapGoal, "expert/1");
  assert.deepEqual([...state.done], [1, 3]);
  assert.deepEqual([...state.cloud], [1]);
  assert.deepEqual([...state.systems], [2]);
  assert.deepEqual([...state.projects], [0, 1, 2]);
  assert.deepEqual([...state.toolPass], ["litellm"]);
  assert.deepEqual([...state.readLessons], ["debutant/0", "expert/1"]);
  assert.equal(Learn.covered("expert/1"), true);
  assert.equal(Learn.done("expert/1"), false);
  assert.equal(Learn.done("expert/0"), true);
});

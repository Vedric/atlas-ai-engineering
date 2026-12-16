const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const scripts = ["course", "scenes", "field", "english", "practice"]
  .map((f) =>
    fs.readFileSync(
      path.resolve(__dirname, "../docs/scripts", f + ".js"),
      "utf8",
    ),
  )
  .join("\n");
function readCourse(en) {
  const result = vm.runInNewContext(
    scripts +
      "\n" +
      (en ? "applyEnglish();" : "") +
      "({course,scenes,fieldCases,examples,predictions,english});",
    { tr: (a, b) => (en ? b : a) },
  );
  return structuredClone(result);
}
const fr = readCourse(false),
  en = readCourse(true);
test("The two editions share IDs, reference URLs, quiz keys and experimental settings", () => {
  assert.equal(en.english.length, 9);
  for (const [i, m] of en.course.entries()) {
    const source = fr.course[i];
    assert.equal(m.quiz[4], source.quiz[4]);
    assert.equal(m.quiz.length, 6);
    assert.ok(m.quiz[+m.quiz[4] + 1]);
    assert.ok(m.refs.every(([t, url]) => t && url.startsWith("https://")));
    assert.deepEqual(
      m.refs.map((r) => r[1]),
      source.refs.map((r) => r[1]),
    );
    assert.equal(en.scenes[i].ref[1], fr.scenes[i].ref[1]);
    const [label, choices, ...control] = en.scenes[i].control;
    assert.ok(label);
    assert.deepEqual(control, fr.scenes[i].control.slice(2));
    if (Array.isArray(choices))
      assert.equal(choices.length, fr.scenes[i].control[1].length);
    else assert.equal(choices, fr.scenes[i].control[1]);
    assert.equal(en.fieldCases[i].real?.[2], fr.fieldCases[i].real?.[2]);
    assert.equal(en.fieldCases[i].options.length, 3);
    assert.equal(m.defs.length, 7);
    assert.equal(m.qa.length, 8);
    assert.ok(m.defs.every((d) => d.length === 4 && d.every(Boolean)));
    assert.ok(m.qa.every((q) => q.length === 2 && q.every(Boolean)));
  }
});
test("Prediction endpoints are valid control positions", () => {
  for (const lang of [fr, en]) {
    assert.equal(lang.predictions.length, 9);
    lang.predictions.forEach(([a, b, q, choices, k, why], i) => {
      const [, options, max, step] = lang.scenes[i].control;
      assert.ok(q && why && choices[k] && a !== b);
      for (const n of [a, b])
        assert.ok(
          Array.isArray(options)
            ? options[n]
            : n >= options && n <= max && (n - options) % step === 0,
        );
    });
  }
});
assert.equal(fr.examples.length, 15);
for (const [i, x] of fr.examples.entries()) {
  test("Python workshop " + (i + 1) + " produces the displayed result", () => {
    assert.deepEqual(x, en.examples[i]);
    const result = execFileSync("python3", ["-I", "-c", x.code], {
      timeout: 5000,
      encoding: "utf8",
    });
    assert.equal(result.trim(), x.out);
  });
}

test("Leaving a completed prediction clears the verdict and the selected answer", () => {
  // The animation is finished, so there is no animation frame left to cancel.
  const result = { textContent: "Correct." };
  const choices = ["true", "false", "false"];
  const animation = fs.readFileSync(
    path.resolve(__dirname, "../docs/scripts/animation.js"),
    "utf8",
  );
  const theatre = vm.runInNewContext(animation + "\nTheatre", {
    AtlasMetrics: {},
    clearInterval,
    document: { addEventListener() {} },
    $: (id) => (id === "#predictionResult" ? result : null),
    all: (selector, visit) => {
      if (selector === "[data-prediction]")
        choices.forEach((_, i) =>
          visit(
            {
              setAttribute: (name, value) => {
                if (name === "aria-pressed") choices[i] = String(value);
              },
            },
            i,
          ),
        );
    },
  });
  theatre.stop();
  assert.equal(result.textContent, "");
  assert.deepEqual(choices, ["false", "false", "false"]);
});

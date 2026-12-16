const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {
  retrieval,
  memory,
  lora,
  classify,
} = require("../docs/scripts/metrics.js");
const docs = path.resolve(__dirname, "../docs");
const read = (p) => fs.readFileSync(path.join(docs, p), "utf8");
test("Reranking recovers the third supporting document at k = 4", () => {
  assert.equal(retrieval(4).r, 2);
  assert.equal(retrieval(4, true).r, 3);
  assert.equal(retrieval(1).r, 0);
  assert.equal(retrieval(4, true).rank, 1);
  assert.deepEqual(
    [...retrieval(4, true).order].sort((a, b) => a - b),
    retrieval(4).order,
  );
});
test("Classification totals and boundary cases", () => {
  assert.deepEqual(classify(0), [5, 15, 0, 0]);
  assert.deepEqual(classify(50), [4, 6, 1, 9]);
  assert.deepEqual(classify(100), [0, 0, 5, 15]);
  for (let t = 0; t <= 100; t += 5)
    assert.equal(
      classify(t).reduce((a, b) => a + b),
      20,
    );
});
test("Weights and KV cache have independent precision assumptions", () => {
  const base = memory(8, 16, 4096, 8, 3),
    q = memory(8, 4, 4096, 8, 3);
  assert.equal(base.kv, 4);
  assert.equal(base.kv, q.kv);
  assert.equal(base.weights, 4 * q.weights);
  assert.equal(base.total, base.weights + 7);
});
test("A LoRA adapter has two low rank matrices per projection", () => {
  assert.deepEqual(lora(4096, 8, 1, 1), { num: 1, base: 16777216, add: 65536 });
  assert.equal(lora(4096, 16, 2, 32).add, 8388608);
});
test("Course items, links and illustrations are intact", () => {
  const result = vm.runInNewContext(
    read("scripts/course.js") + read("scripts/scenes.js") + ";({course,logos,art})",
  );
  assert.equal(result.course.length, 9);
  assert.equal(
    new Set(result.course.flatMap((m) => m.qa.map((pair) => pair[0]))).size,
    72,
  );
  for (const [i, m] of result.course.entries()) {
    assert.equal(m.defs.length, 7);
    assert.equal(m.steps.length, 4);
    assert.ok(m.lab >= 0 && m.lab < 6);
    assert.ok(["0", "1", "2"].includes(m.quiz[4]));
    for (const k of m.logos)
      assert.ok(fs.existsSync(path.join(docs, result.logos[k][1])));
    assert.ok(fs.existsSync(path.join(docs, result.art[i])));
  }
});

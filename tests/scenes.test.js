const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const M = require("../docs/scripts/metrics.js");
const read = (f) =>
  fs.readFileSync(
    path.resolve(__dirname, "../docs/scripts/" + f + ".js"),
    "utf8",
  );
test("Softmax reads scaled logits, is translation invariant and sums to 1", () => {
  const vals = [1, 4, 2];
  for (let i = -3; i <= 5; i += 0.5) {
    const { w, out } = M.attention([0, i, 1], vals);
    assert.ok(Math.abs(w.reduce((a, b) => a + b) - 1) < 1e-12);
    assert.ok(
      Math.abs(
        out - (1 + 4 * Math.exp(i) + 2 * Math.E) / (1 + Math.exp(i) + Math.E),
      ) < 1e-12,
    );
    assert.deepEqual(w, M.attention([1000, i + 1000, 1001], vals).w);
  }
});
test("Cosine projection has correct sign and zero", () => {
  for (const [d, c] of [
    [0, 1],
    [60, 0.5],
    [90, 0],
    [120, -0.5],
    [180, -1],
  ])
    assert.ok(Math.abs(M.cosine(d) - c) < 1e-12);
});
test("Document support and coverage differ, empty answers have no defined fidelity", () => {
  assert.equal(M.grounding(0).fidelity, 1);
  assert.equal(M.grounding(0).coverage, 2 / 3);
  assert.equal(M.grounding(2).fidelity, 3 / 4);
  assert.equal(M.grounding(3).fidelity, null);
});
test("Parallel requests join on the slower branch", () => {
  for (const t of [50, 200, 300, 450, 650]) {
    const d = M.trace(t);
    assert.equal(d.end, Math.max(300, t) + 400);
    assert.equal(d.cumulative - d.end, Math.min(300, t));
  }
});
test("The thirteenth sequence crosses the example memory budget", () => {
  const total = (n) => M.memory(8, 16, 4096, n, 3).total;
  assert.ok(total(12) < 24 && total(13) > 24);
  assert.equal(total(13) - total(12), 0.5);
});
test("Every simulation has a control, evidence, three decisions, consequences and a gate", () => {
  const x = vm.runInNewContext(
    ["course", "scenes", "field", "releases"].map(read).join("\n") +
      ";({course,scenes,fieldCases,releases})",
  );
  for (const [i, s] of x.scenes.entries()) {
    assert.equal(s.steps.length, 4);
    assert.ok(s.control.length >= 3);
    assert.ok(s.limit.length > 60);
    assert.ok(x.course[i].refs.some((ref) => ref[1] === s.ref[1]));
    const c = x.fieldCases[i];
    assert.equal(c.options.length, 3);
    assert.ok(c.options.every(([a, b]) => a.length && b.length));
    assert.ok(c.twist.length && c.gate.length && c.note.length);
  }
  assert.equal(x.fieldCases.filter((c) => c.real).length, 3);
  assert.equal(x.scenes.length, 9);
  assert.equal(x.releases.length, 6);
  for (const r of x.releases) {
    assert.match(r.repo, /^[\w-]+\/[\w-]+$/);
    assert.match(r.tag, /^[vV]?\d+(\.\d+){1,3}(\.post\d+)?$/);
    assert.ok(Number.isFinite(Date.parse(r.day)));
  }
  assert.doesNotMatch(JSON.stringify(x), /[\u2013\u2014]|@icloud|@gmail/i);
});

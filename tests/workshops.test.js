const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = (file) =>
  fs.readFileSync(path.resolve(__dirname, "../docs", file), "utf8");
const { execute, loadPython } = vm.runInNewContext(
  read("scripts/python-worker.js") + ";({execute,loadPython})",
  {
    self: {},
    TextDecoder,
    TextEncoder,
    WebAssembly,
    Blob,
    Response,
    crypto,
    atob,
    DecompressionStream,
    fetch: async (url, options) => {
      assert.equal(url, "../assets/micropython.txt");
      assert.equal(options.credentials, "omit");
      return new Response(read("assets/micropython.txt"));
    },
  },
);
const { examples, pythonTokens, Cloud } = vm.runInNewContext(
  read("scripts/practice.js") +
    "\n" +
    read("scripts/cloud.js") +
    "\n({examples,pythonTokens,Cloud})",
  {
    tr: (a, b) => a,
    e: (s) =>
      s
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;"),
  },
);
const engine = loadPython();
test("The browser runs all nine samples with no host imports", async () => {
  const mod = await engine;
  assert.deepEqual(WebAssembly.Module.imports(mod), []);
  for (const x of examples) {
    const { status, text } = execute(mod, x.code);
    assert.equal(status, "done");
    assert.equal(text.trim(), x.out);
  }
});
test("Runtime separates executions, reports Python errors and bounds memory and output", async () => {
  const mod = await engine;
  const run = (code) => execute(mod, code);
  assert.match(run('x=5\nprint("Athéna")').text, /Athéna/);
  assert.match(run("print(x)").text, /NameError/);
  for (const statement of [
    "import js",
    "import os",
    "import socket",
    'open("input.txt")',
  ]) {
    assert.equal(run(statement).status, "error");
  }
  assert.match(run("print(1/0)").text, /ZeroDivisionError/);
  assert.equal(run("é".repeat(8193)).status, "size");
  assert.throws(() => run('print("a"*17000)'), WebAssembly.RuntimeError);
  assert.throws(
    () => new WebAssembly.Instance(mod).exports.memory.grow(129),
    RangeError,
  );
});
test("Syntax colorization escapes user content", () => {
  const html = pythonTokens('print("<img>") # </span>');
  assert.ok(!html.includes("<img>"));
  assert.ok(html.includes("&lt;/span&gt;"));
  assert.ok(html.includes('class="py-comment"'));
});
test("Tenant grants, reciprocal ranks and upper bounds on calls", () => {
  const calc = Cloud.simulate;
  assert.deepEqual([...calc(0, 0).bars], [1, 0, 0]);
  for (const n of [1, 2]) assert.deepEqual([...calc(0, n).bars], [0, 0, 0]);
  assert.equal(calc(1, 2).bars[0], 1 / 61 + 1 / 62);
  assert.match(calc(1, 1).total, /CR-24/);
  assert.match(calc(1, 2).total, /CR-42/);
  for (let i = 0; i < 3; i++)
    assert.equal(
      calc(2, i).bars.reduce((sum, n) => sum + n, 0),
      100 * (i + 1),
    );
});
test("Only the Python worker can compile Wasm in the standalone server", async (t) => {
  const { makeServer } = await import("../server.mjs");
  const app = makeServer();
  await new Promise((resolve) => app.listen(0, "127.0.0.1", resolve));
  t.after(() => app.close());
  async function csp(path) {
    const res = await fetch(
      "http://127.0.0.1:" + app.address().port + "/" + path,
      { method: "HEAD" },
    );
    return res.headers.get("content-security-policy");
  }
  assert.doesNotMatch(await csp(""), /unsafe-eval/);
  const worker = await csp("scripts/python-worker.js");
  assert.match(worker, /script-src 'wasm-unsafe-eval'/);
  assert.match(worker, /connect-src 'self'/);
  assert.doesNotMatch(worker, /'unsafe-eval'/);
});

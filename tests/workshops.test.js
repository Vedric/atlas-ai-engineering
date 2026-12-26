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
test("The browser runs all fifteen samples with no host imports", async () => {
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
test("Only the interpreter worker can compile Wasm in the standalone server", async (t) => {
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

const studio = vm.runInNewContext(read("scripts/studio.js") + "; Studio", {
  tr: (a) => a,
  e: (s) => s.replaceAll("<", "&lt;"),
});
const loadEngine = vm.runInNewContext(
  read("scripts/python-worker.js") + "; loadEngine",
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
    fetch: async (path, opts) => {
      assert.equal(opts.credentials, "omit");
      assert.equal(opts.redirect, "error");
      assert.match(
        path,
        /^\.\.\/assets\/(micropython|engine-js|engine-sql)\.txt$/,
      );
      return new Response(read(path.slice(3)));
    },
  },
);
for (const lang of Object.keys(studio.languages)) {
  test(
    lang + " solutions match all four datasets in fresh isolated instances",
    async () => {
      const mod = await loadEngine(lang);
      assert.equal(WebAssembly.Module.imports(mod).length, 0);
      assert.equal(studio.tasks.length, 12);
      for (const task of studio.tasks) {
        assert.equal(task.expected.length, 4);
        (task.fixtures ?? studio.fixtures).forEach((rows, j) => {
          const code = studio.pack(
            lang,
            studio.program(lang, task[lang]),
            rows,
            task,
          );
          const r = execute(mod, code);
          assert.equal(r.status, "done", r.text);
          assert.equal(r.text.trim(), task.expected[j], task.name);
        });
      }
    },
  );
}
test("Free editors isolate runs, reject host access and escape highlighted source", async () => {
  const js = await loadEngine("js"),
    sql = await loadEngine("sql");
  assert.equal(
    execute(
      js,
      "console.log(typeof document, typeof fetch, typeof process)",
    ).text.trim(),
    "undefined undefined undefined",
  );
  assert.equal(execute(js, "console.log(6 * 7)").text.trim(), "42");
  assert.equal(execute(js, "const x = ;").status, "error");
  assert.equal(
    execute(
      sql,
      "CREATE TABLE sample(id INTEGER); INSERT INTO sample VALUES (42); SELECT * FROM sample",
    ).text.trim(),
    "42",
  );
  assert.equal(execute(sql, "SELECT * FROM sample").status, "error");
  assert.equal(execute(sql, "ATTACH ':memory:' AS other").status, "error");
  assert.equal(execute(sql, "PRAGMA database_list").status, "error");
  for (const lang of ["sql", "js"])
    assert.doesNotMatch(studio.tokens(lang, "'<svg>'"), /<svg>/);
  await assert.rejects(loadEngine("bad"));
});
test("All lesson experiments reproduce the initial and changed results in the local Python engine", async () => {
  const experiments = vm.runInNewContext(
    read("scripts/chapters.js") + "; Experiments",
    { tr: (f) => f },
  );
  const engine = await loadEngine("python");
  assert.equal(Object.keys(experiments).length, 32);
  for (const [
    route,
    { code, expected, before, after, result },
  ] of Object.entries(experiments)) {
    assert.ok(code.includes(before), route);
    assert.notEqual(expected, result, route);
    for (const [src, value] of [
      [code, expected],
      [code.replace(before, after), result],
    ]) {
      const r = execute(engine, src);
      assert.equal(r.status, "done", route + " " + r.text);
      assert.equal(r.text.trim(), value, route + " " + src);
    }
  }
});

test("New mission identifiers, fixtures, solutions and links align across French and English", () => {
  const english = vm.runInNewContext(read("scripts/studio.js") + ";Studio", {
    tr: (f,g) => g,
    e: s => s,
  });
  assert.equal(studio.keys.length,36);
  assert.deepEqual([...studio.keys], [...english.keys]);
  for (let i=6;i<12;i++) {
    const fr=studio.tasks[i],en=english.tasks[i];
    assert.notEqual(fr.prompt,en.prompt);
    assert.notEqual(fr.hint,en.hint);
    assert.notEqual(fr.why,en.why);
    assert.equal(fr.lesson,en.lesson);
    assert.match(fr.lesson,/^(module|expert)\/\d+$/);
    assert.deepEqual(JSON.parse(JSON.stringify(fr.fixtures)),JSON.parse(JSON.stringify(en.fixtures)));
    assert.deepEqual([...fr.expected],[...en.expected]);
    for (const lang of Object.keys(studio.languages)) assert.equal(fr[lang],en[lang]);
  }
});

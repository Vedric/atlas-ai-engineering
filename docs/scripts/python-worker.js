// One interpreter per click. No imports, host objects, guest file descriptors or JS bridge.
const pythonDigest =
  "649638554dac1bd6e2cca12193eb53c13f560cc369a13a109ea5ef51ba2a1c63";

const engines = {
  python: ["micropython", pythonDigest],
  js: [
    "engine-js",
    "f0a7623f41226a9cf592835ae875d94b575e0d560eedec2d60ed250a87de6ae4",
  ],
  sql: [
    "engine-sql",
    "010f7bfa17d086a3d76288b744b8b9782978172dc402f9cdaf5f01eae693a5c1",
  ],
};
function loadPython() {
  return loadEngine("python");
}
async function loadEngine(lang) {
  if (typeof lang !== "string" || !Object.hasOwn(engines, lang))
    throw Error("Unsupported interpreter");
  const [name, expectedDigest] = engines[lang];
  const response = await fetch("../assets/" + name + ".txt", {
    credentials: "omit",
    redirect: "error",
    mode: "same-origin",
  });
  if (!response.ok) throw Error("Unavailable");
  const payload = (await response.text()).split("BEGIN ATLAS WASM GZIP\n")[1];
  const bytes = Uint8Array.from(atob(payload), (c) => c.charCodeAt(0));
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"));
  const wasm = await new Response(stream).arrayBuffer();
  const sum = new Uint8Array(await crypto.subtle.digest("SHA-256", wasm));
  const hex = Array.from(sum, (x) => x.toString(16).padStart(2, "0")).join("");
  if (hex !== expectedDigest) throw Error("Integrity");
  const module = await WebAssembly.compile(wasm);
  if (WebAssembly.Module.imports(module).length)
    throw Error("Host imports forbidden");
  return module;
}

function execute(module, code) {
  const source = new TextEncoder().encode(code);
  if (source.length > 16384) return { status: "size" };
  const vm = new WebAssembly.Instance(module).exports;
  vm._initialize();
  new Uint8Array(vm.memory.buffer, vm.input_ptr(), source.length).set(source);
  const length = vm.run(source.length);
  const output = new Uint8Array(
    vm.memory.buffer,
    vm.output_ptr(),
    Math.abs(length),
  );
  return {
    status: length < 0 ? "error" : "done",
    text: new TextDecoder().decode(output),
  };
}

self.onmessage = async ({ data }) => {
  self.onmessage = null;
  try {
    const batch = typeof data !== "string";
    const engine = await loadEngine(batch ? data.lang : "python");
    self.postMessage({ status: "started" });
    try {
      if (batch) {
        if (
          !Array.isArray(data.programs) ||
          data.programs.length < 1 ||
          data.programs.length > 4
        )
          throw Error();
        const results = data.programs.map((code) => execute(engine, code));
        self.postMessage({ status: "results", results });
      } else self.postMessage(execute(engine, data));
    } catch {
      self.postMessage({ status: "limit" });
    }
  } catch {
    self.postMessage({ status: "unavailable" });
  } finally {
    self.close();
  }
};

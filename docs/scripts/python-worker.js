// One interpreter per click. No imports, host objects, guest file descriptors or JS bridge.
const expectedDigest =
  "649638554dac1bd6e2cca12193eb53c13f560cc369a13a109ea5ef51ba2a1c63";

async function loadPython() {
  const response = await fetch("../assets/micropython.txt", {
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
  return WebAssembly.compile(wasm);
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
    const engine = await loadPython();
    self.postMessage({ status: "started" });
    try {
      self.postMessage(execute(engine, data));
    } catch {
      self.postMessage({ status: "limit" });
    }
  } catch {
    self.postMessage({ status: "unavailable" });
  } finally {
    self.close();
  }
};

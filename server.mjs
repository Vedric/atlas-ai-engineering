// The same assets are served by GitHub Pages and the standalone container.
// Node's standard library is the only runtime dependency.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("./docs/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
};
const headers = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    "default-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'; img-src 'self' data:; media-src 'self' data:; style-src 'self' 'unsafe-inline'; worker-src 'self'",
};
function representation(content) {
  return {
    content,
    etag: '"' + createHash("sha256").update(content).digest("hex") + '"',
  };
}

// Build an in-memory allowlist once. The request never becomes a filesystem path.
function loadFiles(folder, prefix = "", files = new Map()) {
  for (const f of readdirSync(folder, { withFileTypes: true })) {
    if (f.name.startsWith(".")) continue;
    const url = prefix + "/" + f.name;
    const path = resolve(folder, f.name);
    if (f.isDirectory()) {
      loadFiles(path, url, files);
      continue;
    }
    const mime = types[extname(f.name)];
    if (!f.isFile() || !mime) continue;
    const data = readFileSync(path);
    const compressible = /^(text\/|image\/svg|application\/manifest)/.test(
      mime,
    );
    files.set(url, {
      mime,
      plain: representation(data),
      gzip:
        compressible && data.length > 512
          ? representation(gzipSync(data))
          : null,
    });
  }
  return files;
}

export function makeServer() {
  const files = loadFiles(root);
  // A partial release must not pass the container health check.

  for (const name of [
    "/index.html",
    "/sw.js",
    "/scripts/atlas.js",
    "/scripts/chapters.js",
    "/scripts/recall.js",
    "/scripts/foundations.js",
    "/scripts/studio.js",
    "/reader.css",
    "/scripts/interface.js",
    "/scripts/cloud.js",
    "/scripts/python-worker.js",
    "/assets/micropython.txt",
    "/night.css",
    "/study.css",
    "/scripts/study.js",
    "/scripts/course.js",
    "/scripts/locale.js",
    "/scripts/english.js",
    "/scripts/practice.js",
    "/scripts/animation.js",
    "/scripts/metrics.js",
    "/scripts/scenes.js",
    "/scripts/field.js",
    "/scripts/offline.js",
    "/scripts/releases.js",
    "/manifest.webmanifest",
    "/theatre.css",
    "/style.css",
  ]) {
    if (!files.has(name)) throw new Error("Missing required asset " + name);
  }
  const health =
    JSON.stringify({
      status: "ok",
      app: "atlas-ai-engineering",
      build: files.get("/sw.js").plain.etag.slice(1, 13),
    }) + "\n";
  files.set("/", files.get("/index.html"));
  return createServer(
    { requestTimeout: 15000, headersTimeout: 10000, keepAliveTimeout: 5000 },
    (req, res) => {
      const path = req.url.split("?", 1)[0];
      const head = req.method === "HEAD";
      if (req.method !== "GET" && !head) {
        res.writeHead(405, {
          ...headers,
          Allow: "GET, HEAD",
          "Cache-Control": "no-store",
        });
        res.end();
        return;
      }
      if (path === "/healthz") {
        res.writeHead(200, {
          ...headers,
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        });
        res.end(head ? undefined : health);
        return;
      }
      const asset = files.get(path);
      if (!asset) {
        res.writeHead(404, {
          ...headers,
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        });
        res.end(head ? undefined : "Not found\n");
        return;
      }
      const gzip =
        asset.gzip &&
        (req.headers["accept-encoding"] || "").split(",").some((entry) => {
          const match = /^gzip(?:\s*;\s*q=([0-9.]+))?$/i.exec(entry.trim());
          return match && (match[1] === undefined || Number(match[1]) > 0);
        });
      const data = gzip ? asset.gzip : asset.plain;
      const response = {
        ...headers,
        "Cache-Control": "no-cache",
        "Content-Type": asset.mime,
        ETag: data.etag,
        Vary: "Accept-Encoding",
        ...(gzip ? { "Content-Encoding": "gzip" } : {}),
      };
      // Allow Wasm compilation only inside the disposable Python worker.
      if (path === "/scripts/python-worker.js") {
        response["Content-Security-Policy"] =
          "default-src 'none'; script-src 'wasm-unsafe-eval'; connect-src 'self'; base-uri 'none'";
      }
      const previous = (req.headers["if-none-match"] || "")
        .split(",")
        .map((s) => s.trim().replace(/^W\//, ""));
      if (previous.includes(data.etag) || previous.includes("*")) {
        res.writeHead(304, response);
        res.end();
        return;
      }
      res.writeHead(200, {
        ...response,
        "Content-Length": data.content.length,
      });
      res.end(head ? undefined : data.content);
    },
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const port = Number(process.env.PORT || 8080),
    host = process.env.HOST || "127.0.0.1";
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error("PORT must be between 1 and 65535");
  const app = makeServer();
  app.listen(port, host, () =>
    console.log("Atlas available on " + host + ":" + port),
  );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.once(signal, () => {
      app.close();
      setTimeout(() => app.closeAllConnections(), 8000).unref();
    });
}

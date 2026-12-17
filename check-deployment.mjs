// Check the bytes actually delivered by the server, including nested asset paths.
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { resolve, relative, sep } from "node:path";
const docs = new URL("./docs/", import.meta.url);
const critical = [
  ["", "text/html"],
  ["index.html", "text/html"],
  ["sw.js", "javascript"],
  ["manifest.webmanifest", "json"],
  ["style.css", "text/css"],
  ["theatre.css", "text/css"],
  ["scripts/atlas.js", "javascript"],
  ["scripts/chapters.js", "javascript"],
  ["scripts/recall.js", "javascript"],
  ["scripts/foundations.js", "javascript"],
  ["scripts/studio.js", "javascript"],
  ["reader.css", "text/css"],
  ["scripts/locale.js", "javascript"],
  ["scripts/english.js", "javascript"],
  ["scripts/practice.js", "javascript"],
  ["scripts/course.js", "javascript"],
  ["scripts/metrics.js", "javascript"],
  ["scripts/animation.js", "javascript"],
  ["scripts/scenes.js", "javascript"],
  ["scripts/field.js", "javascript"],
  ["scripts/releases.js", "javascript"],
  ["scripts/offline.js", "javascript"],
  ["assets/illustrations/olympus-phone.webp", "image/webp"],
  ["assets/icons/icon-192.png", "image/png"],
];
// Keep the required files even when missing from the build. Also compare
// every public font, illustration, icon, license and logo against this commit.
const expectedFiles = new Map(critical);
for (const entry of readdirSync(docs, {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile()) continue;
  const file = relative(
    fileURLToPath(docs),
    resolve(entry.parentPath, entry.name),
  )
    .split(sep)
    .join("/");
  if (file.split("/").some((part) => part.startsWith("."))) continue;
  if (!expectedFiles.has(file)) expectedFiles.set(file, null);
}
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
export async function verifyDeployment(address, attempts = 1) {
  const base = new URL(address);
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  if (!["http:", "https:"].includes(base.protocol))
    throw new Error("Expected HTTP or HTTPS");
  const failed = new Map(expectedFiles);
  for (let i = 0; i < attempts && failed.size; ++i) {
    if (i) await delay(5000);
    const entries = [...failed.keys()];
    for (let j = 0; j < entries.length; j += 4)
      await Promise.all(
        entries.slice(j, j + 4).map(async (file) => {
          const url = new URL(
            file.split("/").map(encodeURIComponent).join("/"),
            base,
          );
          const expected = hash(
            readFileSync(new URL(file || "index.html", docs)),
          );
          const mime = expectedFiles.get(file);
          try {
            const response = await fetch(url, {
              headers: { "Cache-Control": "no-cache" },
              signal: AbortSignal.timeout(12000),
              redirect: "error",
            });
            if (!response.ok) throw new Error("HTTP " + response.status);
            if (
              mime &&
              !(response.headers.get("content-type") || "").includes(mime)
            )
              throw new Error(
                "Unexpected MIME type " + response.headers.get("content-type"),
              );
            if (hash(new Uint8Array(await response.arrayBuffer())) !== expected)
              throw new Error("SHA-256 mismatch");
            failed.delete(file);
          } catch (e) {
            failed.set(file, e.message);
          }
        }),
      );
  }
  if (failed.size)
    throw new Error(
      [...failed].map(([key, msg]) => (key || "/") + " " + msg).join("\n"),
    );
  return expectedFiles.size;
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const base = process.argv[2] || "http://127.0.0.1:8080/";
  const count = await verifyDeployment(
    base,
    process.argv.includes("--retry") ? 10 : 1,
  );
  console.log("Verified " + count + " deployed responses at " + base);
}

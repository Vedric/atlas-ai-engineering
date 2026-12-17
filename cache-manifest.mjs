import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("./docs/", import.meta.url));
function list(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) return list(file);
    if (
      !entry.isFile() ||
      entry.name.startsWith(".") ||
      entry.name.endsWith("OFL.txt") ||
      file === join(root, "sw.js")
    )
      return [];
    return [relative(root, file).replaceAll("\\", "/")];
  });
}
const files = list(root).sort();
const code = readFileSync(
  new URL("./worker.template", import.meta.url),
  "utf8",
);
// A stale CDN response must not complete an installation for a newer release.
// Keep lazy media independent so routine lesson updates retain downloaded clips.
const shell = {},
  media = {};
for (const file of files) {
  const bundle = /^assets\/(voice-(fr|en)-\d+|views-\d+)\.txt$/.test(file)
    ? media
    : shell;
  bundle[file] =
    "sha256-" +
    createHash("sha256")
      .update(readFileSync(join(root, file)))
      .digest("base64");
}
const digest = (value) =>
  createHash("sha256").update(value).digest("hex").slice(0, 16);
const source = code
  .replace("MEDIA_VERSION", digest(JSON.stringify(media)))
  .replace("SHELL_LIST", JSON.stringify(shell, null, 2))
  .replace("MEDIA_LIST", JSON.stringify(media, null, 2));
writeFileSync(
  join(root, "sw.js"),
  source.replace("CACHE_VERSION", digest(source)),
);

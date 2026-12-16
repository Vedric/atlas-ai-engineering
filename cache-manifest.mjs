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
const hash = createHash("sha256").update(code);
for (const f of files) hash.update(f).update(readFileSync(join(root, f)));
const version = hash.digest("hex").slice(0, 16);
writeFileSync(
  join(root, "sw.js"),
  code
    .replace("CACHE_VERSION", version)
    .replace("ASSET_LIST", JSON.stringify(files, null, 2)),
);

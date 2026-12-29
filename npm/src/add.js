import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { find, readStudio, search } from "./catalog.js";
import { RUNTIME } from "./files.js";

// Copies icons and their runtime into dir. A file you changed is kept unless force is set.
export function add(names, dir, { force = false } = {}) {
  const missing = names.filter((n) => !find(n));
  if (missing.length) {
    throw new Error(missing.map((n) => {
      const near = search(n, { limit: 5 }).map((i) => i.name);
      return `no icon named "${n}"${near.length ? `. Close: ${near.join(", ")}` : ""}`;
    }).join("\n"));
  }
  const result = { written: [], unchanged: [], kept: [] };
  for (const file of [...RUNTIME, ...new Set(names.map((n) => `icons/${n}.js`))]) {
    const path = join(dir, file), source = readStudio(file);
    if (existsSync(path)) {
      if (readFileSync(path, "utf8") === source) { result.unchanged.push(path); continue; }
      if (!force) { result.kept.push(path); continue; }
    }
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, source);
    result.written.push(path);
  }
  return result;
}

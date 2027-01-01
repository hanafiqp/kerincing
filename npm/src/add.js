import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { find, readStudio, search } from "./catalog.js";
import { RUNTIME, samplesOf } from "./files.js";
import { typesFor } from "./types.js";
import { WRAPPERS, sourceOf } from "./wrappers.js";

// Copies icons and their runtime into dir. A file you changed is kept unless force is set.
// framework: also write the component for it (see wrappers.js).
// types: also write the types for TypeScript (see types.js).
export function add(names, dir, { force = false, framework, types = false } = {}) {
  const wrapper = framework && WRAPPERS[framework];
  if (framework && !wrapper) throw new Error(`--for takes one of: ${Object.keys(WRAPPERS).join(", ")}`);
  const missing = names.filter((n) => !find(n));
  if (missing.length) {
    throw new Error(missing.map((n) => {
      const near = search(n, { limit: 5 }).map((i) => i.name);
      return `no icon named "${n}"${near.length ? `. Close: ${near.join(", ")}` : ""}`;
    }).join("\n"));
  }
  const result = { written: [], unchanged: [], kept: [] };
  // find() also takes other names: "trash" is copied as trash-can.
  const asked = [...new Set(names.map((n) => `icons/${find(n).name}.js`))];
  const files = [...new Set([...RUNTIME, ...asked, ...asked.flatMap((f) => samplesOf(readStudio(f)))])].map((file) => [file, readStudio(file)]);
  if (wrapper) files.push([wrapper.file, sourceOf(wrapper, types)]);
  if (types) files.push(...typesFor(asked, framework));
  for (const [file, source] of files) {
    const path = join(dir, file);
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

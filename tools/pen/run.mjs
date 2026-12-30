// Works out the line style (`pen`) of the icons drawn by hand and writes it into their files.
// Run it after you change the `line` drawing of one: node tools/pen/run.mjs [name1,name2]
// Icons written by tools/family/make.mjs get theirs there.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import { penOf, penText } from "./pen.mjs";

const dir = new URL("../../studio/icons/", import.meta.url);
export const byHand = (source) => !source.startsWith("// Written by tools/family/make.mjs");
// The file with its pen line: replaced if it has one, or else put at the end.
export function withPen(source, pen) {
  const line = `  pen: ${penText(pen)},\n`, had = /^  pen: \{.*\},\n/m;
  if (had.test(source)) return source.replace(had, () => line);
  const end = source.match(/,\n\};\s*$/);
  if (!end) throw new Error("the file does not end the usual way (a comma, then };)");
  return source.slice(0, end.index + 2) + line + source.slice(end.index + 2);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.argv[2]?.split(","); let seen = 0, wrote = 0;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".js") || ["index.js", "bundle.js", "kit.js"].includes(f) || (only && !only.includes(f.slice(0, -3)))) continue;
    const at = fileURLToPath(new URL(f, dir)), source = readFileSync(at, "utf8"); if (!byHand(source)) continue;
    const { default: icon } = await import(new URL(f, dir)); if (!icon.line) continue;
    let next; try { next = withPen(source, penOf(icon)); } catch (e) { throw new Error(`${f}: ${e.message}`); }
    seen++; if (next !== source) { writeFileSync(at, next); wrote++; }
  }
  console.log(`${seen} icons drawn by hand, ${wrote} written`);
}

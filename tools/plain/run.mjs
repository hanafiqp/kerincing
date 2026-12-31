// Writes the simple icons (studio/icons/*-simple.js), and checks them.
//   node tools/plain/run.mjs            all of them; also takes away files whose drawing is gone
//   node tools/plain/run.mjs hotel      only tools/plain/sets/hotel.mjs
//   node tools/plain/run.mjs --check    writes nothing, fails if a file is out of date
// After a name is added or gone: go run ./cmd/kerincing index
import { existsSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { from } from "./all.mjs";
import { problems } from "./check.mjs";
import { TAIL, fileOf, simple } from "./simple.mjs";
const dir = new URL("../../studio/icons/", import.meta.url), args = process.argv.slice(2), check = args.includes("--check"), set = args.find((a) => !a.startsWith("--"));
let wrote = 0, seen = 0, bad = 0;
if (!set) for (const f of readdirSync(dir)) if (f.endsWith(`${TAIL}.js`) && !from.has(f.slice(0, -(TAIL.length + 3)))) { wrote++; if (!check) unlinkSync(new URL(f, dir)); }
for (const [name, s] of from) {
  if (set && s !== set) continue;
  const base = new URL(`${name}.js`, dir); if (!existsSync(base)) { bad++; console.log(`✗ there is no icon "${name}" (sets/${s}.mjs)`); continue; }
  try {
    const { default: icon } = await import(base), made = simple(icon), text = fileOf(made), at = new URL(`${made.name}.js`, dir), errs = problems(made, icon); seen++;
    if (!existsSync(at) || readFileSync(at, "utf8") !== text) { wrote++; if (!check) writeFileSync(at, text); }
    if (errs.length) { bad++; console.log(`✗ ${name}\n${errs.map((e) => `    ${e}`).join("\n")}`); }
  } catch (e) { bad++; console.log(`✗ ${name}: ${e.message}`); }
}
console.log(`${seen} simple icons, ${wrote} ${check ? "out of date" : "written"}, ${bad ? `${bad} with problems` : "no problems"}`);
process.exitCode = bad || (check && wrote) ? 1 : 0;

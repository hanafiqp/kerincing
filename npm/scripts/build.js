// Copies the icons and their runtime from ../studio into this package, and writes icons.json (the catalog).
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { RUNTIME } from "../src/files.js";
import { ALIASES, SIMPLE_ALREADY, aliasesOf, swapsOf } from "../../studio/aliases.js";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const from = at("../../studio/"), to = at("../studio/");

rmSync(to, { recursive: true, force: true });
mkdirSync(to + "icons", { recursive: true });
for (const f of RUNTIME) cpSync(from + f, to + f);
cpSync(from + "samples", to + "samples", { recursive: true });

const catalog = [];
for (const f of readdirSync(from + "icons").sort()) {
  if (!f.endsWith(".js") || ["index.js", "bundle.js", "kit.js"].includes(f)) continue;
  const { default: icon } = await import(new URL(`../../studio/icons/${f}`, import.meta.url));
  if (`${icon.name}.js` !== f) throw new Error(`${f}: its name is "${icon.name}"; the file and the name must match`);
  cpSync(from + "icons/" + f, to + "icons/" + f);
  const { name, label, group, story, color } = icon;
  catalog.push({ name, label, group, story, color, ...(ALIASES[name] && { also: ALIASES[name] }) });
}
const names = new Set(catalog.map((i) => i.name)), taken = new Set(names);
for (const [name, also] of Object.entries(ALIASES)) {
  if (!names.has(name)) throw new Error(`studio/aliases.js: there is no icon "${name}"`);
  for (const a of also) if (taken.has(a)) throw new Error(`studio/aliases.js: "${a}" already means another icon`); else taken.add(a);
}
// The word orders of other sets (circle-plus) are added after the hand-written names, and give way to them.
for (const i of catalog) {
  const more = (i.name.endsWith("-simple") || SIMPLE_ALREADY.has(i.name) ? aliasesOf(i.name) : swapsOf(i.name)).filter((a) => !taken.has(a) && taken.add(a));
  if (more.length) i.also = [...(i.also ?? []), ...more];
}
writeFileSync(at("../icons.json"), JSON.stringify(catalog, null, 1) + "\n");
console.error(`kerincing: packed ${catalog.length} icons`);

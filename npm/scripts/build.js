// Copies the icons and their runtime from ../studio into this package, and writes icons.json (the catalog).
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { RUNTIME } from "../src/files.js";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const from = at("../../studio/"), to = at("../studio/");

rmSync(to, { recursive: true, force: true });
mkdirSync(to + "icons", { recursive: true });
for (const f of RUNTIME) cpSync(from + f, to + f);

const catalog = [];
for (const f of readdirSync(from + "icons").sort()) {
  if (!f.endsWith(".js") || ["index.js", "bundle.js", "kit.js"].includes(f)) continue;
  const { default: icon } = await import(new URL(`../../studio/icons/${f}`, import.meta.url));
  if (`${icon.name}.js` !== f) throw new Error(`${f}: its name is "${icon.name}"; the file and the name must match`);
  cpSync(from + "icons/" + f, to + "icons/" + f);
  const { name, label, group, story, color } = icon;
  catalog.push({ name, label, group, story, color });
}
writeFileSync(at("../icons.json"), JSON.stringify(catalog, null, 1) + "\n");
console.error(`kerincing: packed ${catalog.length} icons`);

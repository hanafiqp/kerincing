// Every simple drawing by the name of its icon. One file per theme in sets/; a name is drawn once.
// Icons that are simple already (SIMPLE_ALREADY) get none; a drawing of theirs in sets/ is only a part for others.
import { readdirSync } from "node:fs";
import { SIMPLE_ALREADY } from "../../studio/aliases.js";
export const from = new Map(); // icon name -> set
export const plain = {};
for (const f of readdirSync(new URL("sets/", import.meta.url)).filter((f) => f.endsWith(".mjs")).sort()) {
  const set = f.slice(0, -4), { default: icons } = await import(new URL(`sets/${f}`, import.meta.url));
  for (const [name, v] of Array.isArray(icons) ? icons.map((n) => [n, true]) : Object.entries(icons)) {
    if (SIMPLE_ALREADY.has(name)) continue;
    if (plain[name]) throw new Error(`"${name}" is drawn in sets/${from.get(name)}.mjs and in sets/${f}`);
    if (v === true) { plain[name] = { draw: true }; from.set(name, set); continue; } // its line drawing will do
    const { draw, motion } = Array.isArray(v) ? { draw: v } : v;
    plain[name] = { draw: draw.flat().join(""), motion }; from.set(name, set);
  }
}

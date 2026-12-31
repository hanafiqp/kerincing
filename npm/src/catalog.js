import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
export const version = JSON.parse(readFileSync(new URL("package.json", root), "utf8")).version;
export const icons = JSON.parse(readFileSync(new URL("icons.json", root), "utf8"));
export const STYLES = ["fun", "solid", "outline", "line", "duotone", "tonal", "glass", "dots", "sticker", "alive", "color"];

// By its name, or by another name for it: find("trash") is the trash-can.
export const find = (name) => icons.find((i) => i.name === name) ?? icons.find((i) => i.also?.includes(name));
export const readStudio = (file) => readFileSync(new URL(`studio/${file}`, root), "utf8");

export function groups() {
  const count = new Map();
  for (const i of icons) count.set(i.group, (count.get(i.group) ?? 0) + 1);
  return [...count].map(([group, n]) => ({ group, icons: n })).sort((a, b) => a.group.localeCompare(b.group));
}

// Every word must match somewhere; matches in the name count most.
export function search(query = "", { group, limit = Infinity } = {}) {
  const asked = query.trim().toLowerCase().replace(/\s+/g, "-"), words = asked.split("-").filter(Boolean);
  const hits = [];
  for (const i of icons) {
    if (group && i.group.toLowerCase() !== group.toLowerCase()) continue;
    const name = i.name.split("-"), label = i.label.toLowerCase(), also = (i.also ?? []).join(" "), rest = `${i.group} ${i.story} ${also}`.toLowerCase();
    let score = 0;
    const all = words.every((w) => {
      const s = name.includes(w) ? 8 : i.also?.includes(w) ? 7 : i.name.includes(w) ? 4 : label.includes(w) ? 3 : rest.includes(w) ? 1 : 0;
      score += s;
      return s > 0;
    });
    if (i.name === asked || i.also?.includes(asked)) score += 9 * words.length; // "plus" before "plus-circle" and its family
    if (all) hits.push([score - name.length / 10, i]);
  }
  return hits.sort((a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name)).slice(0, limit).map((h) => h[1]);
}

// "user-check" -> userCheck. A word JavaScript or the page keeps for itself gets a tail: package -> packageIcon.
const KEPT = new Set("arguments document await break case catch class const continue debugger default delete do else enum eval export extends false finally for function if implements import in instanceof interface let new null package private protected public return static super switch this throw true try typeof var void while with yield".split(" "));
const ident = (name) => (KEPT.has(name) ? `${name}Icon` : name.replace(/-(.)/g, (_, c) => c.toUpperCase()));

// bold: this icon stands in for a simple one ("clock-simple" is the clock), so it takes their line and color.
export const isBold = (asked, icon) => asked.endsWith("-simple") && !icon.name.endsWith("-simple");
export function usage(name, framework, { dir = "./kerincing", bold = false } = {}) {
  const id = ident(name), icon = `import ${id} from "${dir}/icons/${name}.js";`, look = bold ? 'look="line" size={24} bold' : 'look="fun" size={48}';
  if (framework === "react") return `${icon}
import { Kerincing } from "${dir}/Kerincing.jsx";

<Kerincing icon={${id}} ${look} />`;
  if (framework === "vue") return `${icon}
import Kerincing from "${dir}/Kerincing.vue";

<Kerincing :icon="${id}" ${look.replace(/size=\{(\d+)\}/, ':size="$1"')} />`;
  if (framework === "svelte") return `${icon}
import Kerincing from "${dir}/Kerincing.svelte";

<Kerincing icon={${id}} ${look} />`;
  return `${icon}
import { mount } from "${dir}/mount.js";

// The element should be a <button>, so the icon also plays from the keyboard.
mount(document.querySelector("#my-button"), ${id}, { ${bold ? 'style: "line", size: 24, bold: true' : 'style: "fun", size: 48'} });`;
}

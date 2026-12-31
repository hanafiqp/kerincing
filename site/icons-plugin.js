// Splits the icon set for the browser. A page gets a short list of all icons (name, label, group, story),
// and the drawings of a group only when it needs them. Sending every drawing at once is over a megabyte.
//   import { list, load } from "virtual:icons";
//   (await load("Animals")).find((i) => i.name === "cat")
import { fileURLToPath } from "node:url";
import { all } from "../studio/icons/index.js";

const dir = fileURLToPath(new URL("../studio/icons/", import.meta.url)), ID = "virtual:icons", PART = `${ID}/`;
const slug = (group) => group.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
export const groups = new Map();
for (const { name, group } of all) groups.set(group, [...(groups.get(group) ?? []), name]);
const bySlug = new Map([...groups].map(([group, names]) => [slug(group), names]));
if (bySlug.size !== groups.size) throw new Error("two icon groups have the same address");

// The list goes to every visitor of the studio, so it leaves out what can be worked out: "Bell plus" from bell-plus.
const plainly = (name) => name[0].toUpperCase() + name.slice(1).replaceAll("-", " ");
// A simple icon stands right after its icon and shares its words, so there it is a 1, or its own story.
const twin = new Map(all.filter((i) => i.simple).map((i) => [i.simple, i]));
const line = (i) => { const t = twin.get(i.name); return [i.name, i.story, t ? (t.story === i.story ? 1 : t.story) : 0, ...(i.label === plainly(i.name) ? [] : [i.label])]; };
export const listSource = () => `const all = ${JSON.stringify([...groups].map(([group]) => [group, all.filter((i) => i.group === group && !i.simple).map(line)]))};
export const list = all.flatMap(([group, icons]) => icons.flatMap(([name, story, twin, label = name[0].toUpperCase() + name.slice(1).replaceAll("-", " ")]) => [
  { name, label, group, story }, ...(twin ? [{ name: name + "-simple", label: \`\${name === "trash-can" ? "Trash can" : label} simple\`, group, story: twin === 1 ? story : twin, simple: name }] : [])]));
const parts = { ${[...groups.keys()].map((g) => `${JSON.stringify(g)}: () => import("${PART}${slug(g)}")`).join(", ")} };
const got = new Map();
// The icons of a group. Asked for again, it is not fetched again, unless it failed.
export function load(group) {
  if (!got.has(group)) got.set(group, parts[group]().then((m) => m.default).catch((e) => { got.delete(group); throw e; }));
  return got.get(group);
}`;
export const groupSource = (part) => `${bySlug.get(part).map((name, i) => `import i${i} from ${JSON.stringify(`${dir}${name}.js`)};`).join("\n")}
export default [${bySlug.get(part).map((_, i) => `i${i}`).join(", ")}];`;

export const icons = () => ({
  name: "kerincing-icons",
  resolveId: (id) => (id === ID || (id.startsWith(PART) && bySlug.has(id.slice(PART.length))) ? `\0${id}` : undefined),
  load: (id) => (id === `\0${ID}` ? listSource() : id.startsWith(`\0${PART}`) ? groupSource(id.slice(PART.length + 1)) : undefined),
});

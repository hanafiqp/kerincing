// What a simple icon has to be. Returns the problems, in words.
import { parse } from "../draw/tree.mjs";
import { checkIcon, runIcon } from "../../studio/verbs.js";
import { drawingOf } from "./simple.mjs";
import { plain } from "./all.mjs";
const quiet = new Proxy({}, { get: () => () => {} });
/** The parts of a layer that really move when the icon plays. */
export function moved(icon, layer = "line") {
  const t = parse(icon[layer]), seen = new Set(), part = (n) => t.querySelector(`[data-part="${n}"]`);
  const anim = (n) => { const el = typeof n === "string" ? part(n) : n; if (el) seen.add(el.attrs["data-part"]); return { finished: Promise.resolve(), cancel() {} }; };
  runIcon({ part, anim, sound: quiet, body: t.children[0], svg: t }, icon); return [...seen].filter(Boolean);
}
/** icon: the simple one. base: the icon it goes with. */
export function problems(icon, base) {
  const out = []; let t; try { t = parse(drawingOf(base)); } catch (e) { return [e.message]; }
  const shapes = t.querySelectorAll("path, circle, rect"), { pair } = plain[base.name], drawn = plain[base.name].draw !== true;
  for (const n of t.children[0].walk()) for (const k of ["fill", "stroke", "stroke-width", "transform", "mask", "style"]) if (k in n.attrs) out.push(`has ${k}; paint and width come from the style`);
  if (!shapes.length) return [...out, "nothing drawn"];
  for (const layer of ["svg", "glyph", "line"]) {
    out.push(...checkIcon(icon, parse(icon[layer])).map((e) => `${layer}: ${e}`));
    if (!moved(icon, layer).length) out.push(`${layer}: nothing moves; its motion moves other parts (${Object.keys(base.parts ?? {}).join(", ")})`);
  }
  if (!drawn) return out; // a sign has been checked as the icon it comes from
  if (shapes.length > (pair ? 12 : 9)) out.push(`${shapes.length} shapes; 9 at most, better 2 to 5`);
  const off = pair ? 4.2 : 3; // a sign in the corner pulls the middle its way
  const b = t.children[0].getBBox(), x = b.x + b.width, y = b.y + b.height, f = (v) => v.toFixed(1);
  if (b.x < 1.9 || b.y < 1.9 || x > 46.1 || y > 46.1) out.push(`reaches ${f(b.x)},${f(b.y)} to ${f(x)},${f(y)}; stay in 2..46 (the line is 3.8 wide)`);
  if (Math.max(b.width, b.height) < 31) out.push(`only ${f(Math.max(b.width, b.height))} long; reach at least 34`);
  if (Math.abs(b.x + b.width / 2 - 24) > off || Math.abs(b.y + b.height / 2 - 24) > off) out.push(`its middle is ${f(b.x + b.width / 2)},${f(b.y + b.height / 2)}; keep it near 24,24`);
  return out;
}

// Does a simple icon look like the icon it goes with, in every style? Then there is no need for it.
//   node tools/plain/twins.mjs name1,name2     how much differs, style by style
// Both are drawn in one color and compared point by point; a point may lie up to 3 units off, so a bolder or a slightly larger line counts as the same.
import { createRequire } from "node:module";
import { STYLES } from "../../studio/variants.js";
import { cell } from "../draw/cell.mjs";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp"), ROOM = 3, INK = "#2f5fd0";
const paint = async (icon, style) => {
  const c = await cell({ ...icon, color: INK, accent: icon.accent && "#e0701a" }, style, 48, null, 1, ["line", "solid", "outline", "duotone"].includes(style) ? INK : undefined);
  const { data } = await sharp(c.png).flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, n: c.side };
};
const near = []; for (let y = -ROOM; y <= ROOM; y++) for (let x = -ROOM; x <= ROOM; x++) if (x * x + y * y <= ROOM * ROOM + 1) near.push([x, y]);
near.sort((a, b) => a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2);
function off(a, b) { // the share of a's ink that has nothing like it in b
  const n = a.n; let ink = 0, bad = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = (y * n + x) * 3, d = a.data; if (d[i] + d[i + 1] + d[i + 2] > 720) continue; ink++;
    if (!near.some(([u, v]) => { const X = x + u, Y = y + v; if (X < 0 || Y < 0 || X >= n || Y >= n) return false; const j = (Y * n + X) * 3; return Math.max(Math.abs(d[i] - b.data[j]), Math.abs(d[i + 1] - b.data[j + 1]), Math.abs(d[i + 2] - b.data[j + 2])) < 60; })) bad++;
  }
  return bad / (ink || 1);
}
/** How much differs in each style: 0 is the same picture, 1 has nothing in common. */
export async function differs(simple, base, styles = STYLES) {
  const out = {}; for (const s of styles) { const [a, b] = await Promise.all([paint(simple, s), paint(base, s)]); out[s] = +Math.max(off(a, b), off(b, a)).toFixed(3); } return out;
}
/** Is it the same picture in all of them? The style line does not count: there the icon has a gap, and a thinner line. */
export async function alike(simple, base) {
  for (const s of STYLES) if (s !== "line" && (await differs(simple, base, [s]))[s] > 0.1) return false; return true;
}
if (process.argv[1] === new URL(import.meta.url).pathname) for (const n of process.argv[2].split(",")) {
  const [a, b] = await Promise.all([`${n}-simple`, n].map(async (f) => (await import(`../../studio/icons/${f}.js`)).default)); console.log(n, JSON.stringify(await differs(a, b)));
}

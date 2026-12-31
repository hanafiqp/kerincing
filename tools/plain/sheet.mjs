// Simple icons on one picture, to look at.
//   node tools/plain/sheet.mjs OUT.png hotel            a set; also door,key
//   node tools/plain/sheet.mjs OUT.png hotel --styles   every style, instead of small sizes and the motion
//   node tools/plain/sheet.mjs OUT.png hotel --wall     many at once: line, solid, duotone, fun, glass
// Without these each icon: line and solid at 48 px, both at 24, 20 and 16 px, both on dark, and the motion at 150, 350 and 600 ms.
import { createRequire } from "node:module";
import { from, plain } from "./all.mjs";
import { simple } from "./simple.mjs";
import { STYLES } from "../../studio/variants.js";
import { cell } from "../draw/cell.mjs";
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp"), args = process.argv.slice(2), styles = args.includes("--styles"), wall = args.includes("--wall"), [out, what] = args.filter((a) => !a.startsWith("--"));
const names = (what ?? "").split(",").flatMap((w) => { const own = [...from].filter(([, s]) => s === w).map(([n]) => n); return own.length ? own : plain[w] ? [w] : []; });
if (!names.length || !out?.endsWith(".png")) throw new Error("usage: node tools/plain/sheet.mjs OUT.png set [--styles]   (or name1,name2)");
const Z = 1.5, W = styles ? 640 : wall ? 236 : 470, H = wall ? 58 : 76, per = styles ? 2 : wall ? 6 : 3, layers = [], text = [], D = "#17181c";
const cells = wall ? ["line", "solid", "duotone", "fun", "glass"].map((s, i) => [24 + i * 44, 36, s, 22]) : styles ? STYLES.map((s, i) => [34 + i * 56, 44, s]) : [[34, 48, "line"], [90, 48, "solid"], ...[24, 20, 16].flatMap((px, i) => [[134 + i * 28, px, "line", 24], [134 + i * 28, px, "solid", 52]]), [224, 24, "line", 24, null, "#ffffff"], [224, 24, "solid", 52, null, "#ffffff"], ...[150, 350, 600].flatMap((t, i) => [[270 + i * 66, 36, "line", 38, t], ])];
for (const [i, n] of names.entries()) {
  const x = (i % per) * W, y = Math.floor(i / per) * H, icon = simple((await import(`../../studio/icons/${n}.js`)).default);
  text.push(`<text x="${x + 6}" y="${y + H - 5}">${n}</text>`); if (!styles && !wall) text.push(`<rect x="${x + 206}" y="${y + 6}" width="36" height="62" rx="8" fill="${D}"/>`);
  for (const [cx, px, st, cy = 34, t, c] of cells) { const d = await cell(icon, st, px, t ?? null, Z, c); layers.push({ input: d.png, left: Math.max(0, Math.round((x + cx) * Z - d.side / 2)), top: Math.max(0, Math.round((y + cy) * Z - d.side / 2)) }); }
}
const h = Math.ceil(names.length / per) * H + 8;
await sharp({ create: { width: W * per * Z, height: Math.round(h * Z), channels: 3, background: "#fff" } }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * per * Z}" height="${Math.round(h * Z)}" viewBox="0 0 ${W * per} ${h}" font-family="Helvetica" font-size="10" fill="#5f626c">${text.join("")}</svg>`) }, ...layers]).png().toFile(out);
console.log(`${names.length} icons, ${out}`);

// Line and solid next to each other, to look at.
//   node tools/plain/pairs.mjs OUT.png set|name1,name2      node tools/plain/pairs.mjs --count name
import { createRequire } from "node:module";
import { all as icons } from "../../studio/icons/index.js";
import { drawingOf } from "./simple.mjs";
import { from, plain } from "./all.mjs";
import { solidOf } from "./solid.mjs";
import { SAY } from "./solid-says.mjs";
const byName = new Map(icons.map((i) => [i.name, i])), args = process.argv.slice(2), drawing = (n) => drawingOf(byName.get(n));
if (args[0] === "--count") { for (const n of args[1].split(",")) { console.log(n); for (const r of solidOf(drawing(n), SAY[n]).all) console.log(`  ${r.n} ${r.kind}${r.closed ? " closed" : ""}${r.dot ? " dot" : ""} ${r.d.slice(0, 90)}`); } process.exit(); }
const sharp = createRequire(new URL("../../site/package.json", import.meta.url))("sharp"), [out, what] = args;
const names = what.split(",").flatMap((w) => { const own = [...from].filter(([, s]) => s === w).map(([n]) => n); return own.length ? own : [w]; });
const css = `.l *{fill:none;stroke:#17181c;stroke-width:3.8;stroke-linecap:round;stroke-linejoin:round}.l .dot,.l .full{fill:#17181c}.l .dot{stroke:none}.l .lit,.s .lit{display:none}
.s *{fill:none;stroke:#17181c;stroke-width:3.8;stroke-linecap:round;stroke-linejoin:round}.s .b,.s .full,.s .dot{fill:#17181c}.s .o{stroke-width:4.8}.s .k{stroke:#fff}.s .k.dot,.s .k.full{fill:#fff}.s .dot{stroke:none}.s .kf{fill:#fff;stroke:none}.s .h{fill:#fff;stroke:#fff;stroke-width:8.8}.s .hn{stroke:#fff;stroke-width:8.8}`;
const W = 150, H = 62, per = 12; let t = "";
for (const [i, n] of names.entries()) {
  const x = (i % per) * W, y = Math.floor(i / per) * H, d = drawing(n), s = solidOf(d, SAY[n]).solid.children.join(""), at = (px, dx, cls, m) => `<svg x="${x + dx}" y="${y + 4 + (40 - px) / 2}" width="${px}" height="${px}" viewBox="0 0 48 48" overflow="visible"><g class="${cls}">${m}</g></svg>`;
  t += at(40, 4, "l", d) + at(40, 52, "s", s) + at(20, 104, "s", s) + at(16, 130, "s", s) + `<text x="${x + 4}" y="${y + 57}">${n}</text>`;
}
const h = Math.ceil(names.length / per) * H;
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * per}" height="${h}" viewBox="0 0 ${W * per} ${h}" font-family="Helvetica" font-size="8.5"><style>${css}</style><rect width="100%" height="100%" fill="#fff"/>${t}</svg>`), { density: 96 * 1.35 }).png().toFile(out);
console.log(`${names.length} pairs, ${out}`);

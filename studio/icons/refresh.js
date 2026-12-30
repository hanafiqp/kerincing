import { solid } from "./kit.js";
const C = { base: "#E64980", shade: "#C2255C", light: "#FFDEEB" };
const CX = 24, CY = 24;
const f = (n) => +n.toFixed(2);
const at = (r, deg) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// One curved arrow: a band (r 11..16) running clockwise from a0 to a1, with a head at a1.
// Line layer uses a wider band (r 10..16.5), so fun shows more pink and less navy.
const arrow = (a0, a1, ri = 11, ro = 16, hi = 7.5, ho = 19.5) => {
  const pts = [];
  for (let a = a0; a < a1; a += 10) pts.push(at(ro, a));
  pts.push(at(ro, a1), at(ho, a1), at((ri + ro) / 2, a1 + 24), at(hi, a1), at(ri, a1));
  for (let a = a1 - 10; a > a0; a -= 10) pts.push(at(ri, a));
  pts.push(at(ri, a0));
  return round(pts, 1.8);
};
const ARROWS = `${arrow(-165, -40)} ${arrow(15, 140)}`;
export default {
  name: "refresh", label: "Refresh", group: "Interface", story: "Arrows whirl round and settle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrows">${solid(ARROWS, C, 1.6)}
    <path class="hl" d="M10.5 19 A14 14 0 0 1 14 13.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="arrows"><path d="${ARROWS}"/></g>`,
  line: `
  <g data-part="arrows"><path class="s" d="${arrow(-165, -40, 10, 16.5, 6.5, 20)}"/><path class="s" d="${arrow(15, 140, 10, 16.5, 6.5, 20)}"/></g>`,
  parts: { arrows: null },
  motion: [{ verb: "spin", sfx: "loop", part: "arrows", pivot: [CX, CY], turns: 1, duration: 950, sound: "whoosh" }],
};

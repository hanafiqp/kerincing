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
  pen: { 0: "M11.36 19.76 L12.54 17.65 Q13.32 16.25 14.41 15.07 L14.49 14.99 Q15.51 13.89 16.75 13.07 Q18 12.24 19.4 11.73 L19.52 11.69 Q21.03 11.14 22.63 10.97 Q24.23 10.8 25.82 11.03 Q27.42 11.25 28.91 11.85 Q30.41 12.46 31.71 13.4 L36.73 17.04 M31.52 20.03 L36.73 17.04 L37.94 11.15", 1: "M36.64 28.24 L35.46 30.35 Q34.68 31.75 33.59 32.93 L33.51 33.01 Q32.49 34.11 31.25 34.93 Q30 35.76 28.6 36.27 L28.48 36.31 Q26.97 36.86 25.37 37.03 Q23.77 37.2 22.18 36.97 Q20.58 36.75 19.09 36.15 Q17.59 35.54 16.29 34.6 L11.27 30.96 M16.48 27.97 L11.27 30.96 L10.06 36.85" },
};

import { solid, gloss } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// Next track: a fat triangle running into an end bar.
const TRI = round([[5, 8], [30.5, 24], [5, 40]], 3.4);
const BAR = "M36.5 8 H38.5 A3.5 3.5 0 0 1 42 11.5 V36.5 A3.5 3.5 0 0 1 38.5 40 H36.5 A3.5 3.5 0 0 1 33 36.5 V11.5 A3.5 3.5 0 0 1 36.5 8 Z";
export default {
  name: "skip-forward", label: "Skip forward", group: "Media controls", story: "Triangle dashes into the end bar", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tri">${solid(TRI, C, 1.6)}${gloss(8, 13.5, 5)}</g>
  <g data-part="bar">${solid(BAR, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="tri"><path d="${TRI}"/></g>
  <g data-part="bar"><path d="${BAR}"/></g>`,
  line: `
  <g data-part="tri"><path class="s" d="${TRI}"/></g>
  <g data-part="bar"><path class="s" d="${BAR}"/></g>`,
  parts: { tri: null, bar: null },
  motion: [
    { verb: "slide", part: "tri", by: [3, 0], hold: 140, sfx: "swoosh" },
    { verb: "slide", part: "bar", by: [2, 0], hold: 60, delay: 230, material: "switch" },
  ],
  pen: { 0: [18.8, 6.3], 1: [9.2, 6.2] },
};

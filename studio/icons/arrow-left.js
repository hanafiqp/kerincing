import { solid, gloss } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF0BF" };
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
// A chunky arrow: wide head on the left, thick shaft, every corner rounded.
const ARROW = round([[6, 24], [23.5, 6.5], [23.5, 17.5], [42.5, 17.5], [42.5, 30.5], [23.5, 30.5], [23.5, 41.5]], 2.8);
export default {
  name: "arrow-left", label: "Arrow left", group: "Arrows & navigation", story: "Arrow dashes left and springs back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.6)}${gloss(27, 20.2, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", sfx: "glide", part: "arrow", by: [-4, 0], hold: 200, material: "whoosh" }],
  pen: { 0: "M8.49 24 L41.2 24 M17.79 13.4 L8.49 24 L17.79 34.6" },
};

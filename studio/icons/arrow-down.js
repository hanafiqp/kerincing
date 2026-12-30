import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#E0661A", light: "#FFE3CC" };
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
// A chunky arrow: wide head at the bottom, thick shaft, every corner rounded.
const ARROW = round([[24, 42], [6.5, 24.5], [17.5, 24.5], [17.5, 5.5], [30.5, 5.5], [30.5, 24.5], [41.5, 24.5]], 2.8);
export default {
  name: "arrow-down", label: "Arrow down", group: "Arrows & navigation", story: "Arrow drops down and bounces back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.6)}
    <rect class="hl" x="20.2" y="9" width="1.8" height="9" rx=".9" fill="#fff" opacity=".35"/></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", sfx: "fall", part: "arrow", by: [0, 3.5], hold: 200, material: "whoosh" }],
  pen: { 0: "M24 39.51 L24 6.8 M13.4 30.21 L24 39.51 L34.6 30.21" },
};

import { solid } from "./kit.js";
const C = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6" };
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
// A chunky arrow: wide head, thick shaft, every corner rounded.
const ARROW = round([[24, 6], [41.5, 23.5], [30.5, 23.5], [30.5, 42.5], [17.5, 42.5], [17.5, 23.5], [6.5, 23.5]], 2.8);
export default {
  name: "arrow-up", label: "Arrow up", group: "Arrows & navigation", story: "Arrow zips up and springs back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.6)}
    <rect class="hl" x="20.2" y="26.5" width="1.8" height="9" rx=".9" fill="#fff" opacity=".35"/></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", sfx: "rise", part: "arrow", by: [0, -4], hold: 200, material: "whoosh" }],
  pen: { 0: "M24 8.49 L24 41.2 M34.6 17.79 L24 8.49 L13.4 17.79" },
};

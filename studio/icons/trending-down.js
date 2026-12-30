import { solid } from "./kit.js";
const C = { base: "#FF5F57", shade: "#D63B35", light: "#FFE1DF" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner); a point's third number is its own radius.
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(p[2] ?? r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// The mirror of trending-up: a graph line that bumps once and then falls.
const LINE = round([[4.7, 17.8], [16.5, 29.6], [24, 22.1], [32.1, 30.2], [25.8, 36.5], [43.5, 36.5], [43.5, 18.8], [37.2, 25.1], [24, 11.9], [16.5, 19.4], [9.8, 12.7]], 2.4);
export default {
  name: "trending-down", label: "Trending down", group: "Chevrons & corners", story: "Line slides down to the right", color: C.base, body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="line">${solid(LINE, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="line"><path d="${LINE}"/></g>`,
  line: `
  <g data-part="line"><path class="s" d="${LINE}"/></g>`,
  parts: { line: null },
  motion: [
    { verb: "slide", part: "line", by: [3, 3], hold: 260, material: "whoosh", sfx: "fall" },
  ],
  pen: { 0: "M5.5 13.5 L16.6 24.6 L24.4 16.8 L42 34.4 M30 34.8 H42.4 V22.4" },
};

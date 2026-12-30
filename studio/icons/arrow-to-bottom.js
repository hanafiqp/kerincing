import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#DB6416", light: "#FFE6D3" };
const A = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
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
// An arrow of length len with its tip at (x, y), pointing deg clockwise from right: head hl long and 2hw wide, shaft 2sw thick.
const aim = ([x, y], deg, len, hl, hw, sw) => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  return [[0, 0], [-hl, hw], [-hl, sw], [-len, sw], [-len, -sw], [-hl, -sw], [-hl, -hw]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
};
// The bar is the end of the page; the arrow stops right above it.
const ARROW = round(aim([24, 32], 90, 27.5, 15, 15, 6), 2.6);
const BAR = round([[6.5, 36], [41.5, 36], [41.5, 43.5], [6.5, 43.5]], 3);
export default {
  name: "arrow-to-bottom", label: "Arrow to bottom", group: "Chevrons & corners", story: "Arrow drops and thumps the bar", color: C.base, accent: A.base, body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bar">${solid(BAR, A, 1.6)}</g>
  <g data-part="arrow">${solid(ARROW, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="bar"><path d="${BAR}"/></g>
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="bar"><path class="s ac" d="${BAR}"/></g>
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { bar: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3], hold: 160, material: "whoosh", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [0, 1.6], hold: 60, material: "switch", delay: 220, sfx: "none" },
  ],
  pen: { 0: "M7.8 39.75 L40.2 39.75", 1: "M24 29.58 L24 5.8 M13.28 20.42 L24 29.58 L34.72 20.42" },
};

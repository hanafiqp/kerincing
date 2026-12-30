import { solid } from "./kit.js";
const C = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6" };
const A = { base: "#FFC21F", shade: "#DB9A00", light: "#FFF1C4" };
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
// The bar is the top of the page; the arrow stops right under it.
const ARROW = round(aim([24, 16], -90, 27.5, 15, 15, 6), 2.6);
const BAR = round([[6.5, 4.5], [41.5, 4.5], [41.5, 12], [6.5, 12]], 3);
export default {
  name: "arrow-to-top", label: "Arrow to top", group: "Chevrons & corners", story: "Arrow flies up and bumps the bar", color: C.base, accent: A.base, body: "ui", size: 0.8,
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
    { verb: "slide", part: "arrow", by: [0, -3], hold: 160, material: "whoosh", sfx: "arrive" },
    { verb: "slide", part: "bar", by: [0, -2], hold: 60, material: "switch", delay: 220, sfx: "none" },
  ],
  pen: { 0: "M7.8 8.25 L40.2 8.25", 1: "M24 18.42 L24 42.2 M34.72 27.58 L24 18.42 L13.28 27.58" },
};

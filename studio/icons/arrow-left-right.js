import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const A = { base: "#FF5F57", shade: "#D63B35", light: "#FFE1DF" };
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
// Two arrows side by side, one going left and one going right.
const LEFT = round(aim([5, 14.2], 180, 37, 12, 9.6, 4.6), 2.4);
const RIGHT = round(aim([43, 33.8], 0, 37, 12, 9.6, 4.6), 2.4);
export default {
  name: "arrow-left-right", label: "Arrow left right", group: "Chevrons & corners", story: "Two arrows pass each other and return", color: C.base, accent: A.base, body: "ui", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="left">${solid(LEFT, C, 1.6)}</g>
  <g data-part="right">${solid(RIGHT, A, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="left"><path d="${LEFT}"/></g>
  <g data-part="right"><path d="${RIGHT}"/></g>`,
  line: `
  <g data-part="left"><path class="s" d="${LEFT}"/></g>
  <g data-part="right"><path class="s ac" d="${RIGHT}"/></g>`,
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [-3, 0], hold: 240, material: "whoosh", sfx: "swap" },
    { verb: "slide", part: "right", by: [3, 0], hold: 240, material: "whoosh", delay: 120, sfx: "none" },
  ],
  pen: { 0: "M7.44 14.2 L40.7 14.2 M15.74 6.04 L7.44 14.2 L15.74 22.36", 1: "M40.56 33.8 L7.3 33.8 M32.26 41.96 L40.56 33.8 L32.26 25.64" },
};

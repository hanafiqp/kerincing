import { solid } from "./kit.js";
const C = { base: "#16C2B0", shade: "#0C968A", light: "#D2F6F1" };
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
// Two arrows leaving the middle for the corners.
const UP = round(aim([43.5, 4.5], -45, 21, 12, 12, 4.4), 2.4);
const DOWN = round(aim([4.5, 43.5], 135, 21, 12, 12, 4.4), 2.4);
export default {
  name: "maximize", label: "Maximize", group: "Cursors & actions", story: "Arrows push out to the corners", color: C.base, body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="up">${solid(UP, C, 1.6)}</g>
  <g data-part="down">${solid(DOWN, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="up"><path d="${UP}"/></g>
  <g data-part="down"><path d="${DOWN}"/></g>`,
  line: `
  <g data-part="up"><path class="s" d="${UP}"/></g>
  <g data-part="down"><path class="s" d="${DOWN}"/></g>`,
  parts: { up: null, down: null },
  motion: [
    { verb: "slide", sfx: "grow", part: "up", by: [2.5, -2.5], hold: 260, material: "none" },
    { verb: "slide", sfx: "none", part: "down", by: [-2.5, 2.5], hold: 260, material: "none" },
  ],
  pen: { 0: "M27 21 L41.6 6.4 M31 6 H42 V17", 1: "M21 27 L6.4 41.6 M17 42 H6 V31" },
};

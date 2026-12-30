import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#DB6416", light: "#FFE6D3" };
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
// Two arrows coming from the corners to the middle.
const UP = round(aim([27.2, 20.8], 135, 21, 12, 12, 4.4), 2.4);
const DOWN = round(aim([20.8, 27.2], -45, 21, 12, 12, 4.4), 2.4);
export default {
  name: "minimize", label: "Minimize", group: "Cursors & actions", story: "Arrows pull in to the middle", color: C.base, body: "ui", size: 0.7,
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
    { verb: "slide", sfx: "shrink", part: "up", by: [-2, 2], hold: 180, material: "switch" },
    { verb: "slide", sfx: "none", part: "down", by: [2, -2], hold: 180, material: "switch" },
  ],
  pen: { 0: "M42.6 5.4 L29 19 M28.7 8.6 V19.3 H39.4", 1: "M5.4 42.6 L19 29 M19.3 39.4 V28.7 H8.6" },
};

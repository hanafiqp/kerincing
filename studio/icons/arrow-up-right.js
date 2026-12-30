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
// The chunky arrow of the set, turned to the top-right corner.
const ARROW = round(aim([42.8, 5.2], -45, 44.4, 20.6, 20.6, 7.5), 3);
export default {
  name: "arrow-up-right", label: "Arrow up right", group: "Chevrons & corners", story: "Arrow shoots to the corner and back", color: C.base, body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [
    { verb: "slide", sfx: "rise", part: "arrow", by: [3, -3], hold: 200, material: "whoosh" },
  ],
  pen: { 0: "M9 39 L39.5 8.5 M17 8.5 H39.5 V31" },
};

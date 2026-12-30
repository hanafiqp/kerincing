import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF", down: "#FF6B5B", downShade: "#D94A3D" };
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
// Two arrows side by side, one up and one down, offset so their heads have room.
const UP = round([[14, 6], [23, 16.5], [18.5, 16.5], [18.5, 37], [9.5, 37], [9.5, 16.5], [5, 16.5]], 2.4);
const DOWN = round([[34, 42], [25, 31.5], [29.5, 31.5], [29.5, 11], [38.5, 11], [38.5, 31.5], [43, 31.5]], 2.4);
export default {
  name: "swap-vertical", label: "Swap", group: "Arrows & navigation", story: "Up and down arrows slide past each other", color: C.base, accent: C.down,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="up">${solid(UP, C, 1.4)}</g>
  <g data-part="down">${solid(DOWN, { base: C.down, shade: C.downShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="up"><path d="${UP}"/></g>
  <g data-part="down"><path d="${DOWN}"/></g>`,
  line: `
  <g data-part="up"><path class="s" d="${UP}"/></g>
  <g data-part="down"><path class="s ac" d="${DOWN}"/></g>`,
  parts: { up: null, down: null },
  motion: [
    { verb: "slide", part: "up", by: [0, -3], hold: 280, material: "whoosh", sfx: "swap" },
    { verb: "slide", part: "down", by: [0, 3], hold: 280, material: "none" },
  ],
  pen: { 0: "M14 8.41 L14 35.7 M21.63 15.44 L14 8.41 L6.37 15.44", 1: "M34 39.59 L34 12.3 M26.37 32.56 L34 39.59 L41.63 32.56" },
};

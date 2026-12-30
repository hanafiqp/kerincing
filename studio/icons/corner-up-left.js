import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF" };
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
// Up, round the corner, and back to the left.
const ARROW = round([[42.5, 43.5], [32, 43.5], [32, 23.3], [20, 23.3], [20, 32.5], [5, 18], [20, 3.5], [20, 12.7], [42.5, 12.7, 8]], 2.6);
export default {
  name: "corner-up-left", label: "Corner up left", group: "Chevrons & corners", story: "Arrow turns the corner to the left", color: C.base, body: "ui", size: 1.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow"><g data-part="turn">${solid(ARROW, C, 1.6)}</g></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><g data-part="turn"><path d="${ARROW}"/></g></g>`,
  line: `
  <g data-part="arrow"><g data-part="turn"><path class="s" d="${ARROW}"/></g></g>`,
  parts: { arrow: null, turn: "arrow" },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -2], hold: 60, material: "none" },
    { verb: "slide", part: "turn", by: [-3, 0], hold: 200, material: "whoosh", delay: 200, sfx: "bend" },
  ],
  pen: { 0: "M7.44 18 L37.25 18 L37.25 42.2 M16.77 7.43 L7.44 18 L16.77 28.57" },
};

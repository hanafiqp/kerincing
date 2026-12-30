import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3BD6", light: "#EDE4FF" };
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
// Down, round the corner, and off to the right.
const ARROW = round([[5.5, 4.5], [16, 4.5], [16, 24.7], [28, 24.7], [28, 15.5], [43, 30], [28, 44.5], [28, 35.3], [5.5, 35.3, 8]], 2.6);
export default {
  name: "corner-down-right", label: "Corner down right", group: "Chevrons & corners", story: "Arrow turns the corner to the right", color: C.base, body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow"><g data-part="turn">${solid(ARROW, C, 1.6)}</g></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><g data-part="turn"><path d="${ARROW}"/></g></g>`,
  line: `
  <g data-part="arrow"><g data-part="turn"><path class="s" d="${ARROW}"/></g></g>`,
  parts: { arrow: null, turn: "arrow" },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 2.5], hold: 60, material: "none" },
    { verb: "slide", part: "turn", by: [3, 0], hold: 200, material: "whoosh", delay: 200, sfx: "bend" },
  ],
  pen: { 0: "M40.56 30 L10.75 30 L10.75 5.8 M31.23 40.57 L40.56 30 L31.23 19.43" },
};

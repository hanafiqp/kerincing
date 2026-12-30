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
// One stem from below that forks into two arrows. Right half, mirrored for the left.
const HALF = [[24, 19.3], [33, 10.3], [28.7, 6], [43.5, 6], [43.5, 20.8], [39.2, 16.5], [29.2, 26.5], [29.2, 43]];
const FORK = round([...HALF, ...HALF.slice(1).reverse().map(([x, y]) => [48 - x, y])], 2.4);
export default {
  name: "arrows-split", label: "Arrows split", group: "Chevrons & corners", story: "One path springs into two arrows", color: C.base, body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fork">${solid(FORK, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="fork"><path d="${FORK}"/></g>`,
  line: `
  <g data-part="fork"><path class="s" d="${FORK}"/></g>`,
  parts: { fork: null },
  motion: [
    { verb: "pop", part: "fork", scale: 1.1, origin: "50% 100%", tone: "none", sfx: "split" },
  ],
  pen: { 0: "M24 42.5 V28 L6.5 8 M6 19.5 V7.5 H18 M24 28 L41.5 8 M42 19.5 V7.5 H30" },
};

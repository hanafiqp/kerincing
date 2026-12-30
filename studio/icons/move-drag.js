import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3BD6", light: "#EDE4FF" };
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
// Turn points around the centre by a multiple of 90 degrees.
const turn = (pts, q) => pts.map(([x, y]) => {
  for (let i = 0; i < q; i++) [x, y] = [48 - y, x];
  return [x, y];
});
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Four short arrows leaving a round grip in the middle (the "move" cursor).
const UP = [[24, 5.5], [31.5, 14], [28, 14], [28, 24], [20, 24], [20, 14], [16.5, 14]];
const ARMS = [["up", 0, [0, -3]], ["right", 1, [3, 0]], ["down", 2, [0, 3]], ["left", 3, [-3, 0]]]
  .map(([n, q, by]) => [n, round(turn(UP, q), 2.2), by]);
const HUB = disc(24, 24, 6.2);
export default {
  name: "move-drag", label: "Move", group: "Arrows & navigation", story: "Four arrows push out from the grip", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${ARMS.map(([n, d]) => `<g data-part="${n}">${solid(d, C, 1.4)}</g>`).join("")}
  ${solid(HUB, C, 1.4)}<circle cx="24" cy="24" r="3" fill="${C.light}"/>
</svg>`,
  glyph: `
  ${ARMS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}
  <path class="gap" d="${HUB}"/><path d="${HUB}"/>`,
  line: `
  ${ARMS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}
  <path class="s lt" d="${HUB}"/>`,
  parts: { up: null, right: null, down: null, left: null },
  motion: ARMS.map(([n, , by], i) => ({ verb: "slide", part: n, by, hold: 260, material: "none", ...(i ? {} : { sfx: "nudge" }) })),
  pen: { 0: "M24 7.83 L24 22.7 M30.39 13.21 L24 7.83 L17.61 13.21", 1: "M40.17 24 L25.3 24 M34.79 30.39 L40.17 24 L34.79 17.61", 2: "M24 40.17 L24 25.3 M17.61 34.79 L24 40.17 L30.39 34.79", 3: "M7.83 24 L22.7 24 M13.21 17.61 L7.83 24 L13.21 30.39" },
};

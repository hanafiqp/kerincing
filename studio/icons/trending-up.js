import { solid } from "./kit.js";
const C = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6" };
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
// A graph line that dips once and then climbs, ending in an arrow head.
const LINE = round([[4.7, 30.2], [16.5, 18.4], [24, 25.9], [32.1, 17.8], [25.8, 11.5], [43.5, 11.5], [43.5, 29.2], [37.2, 22.9], [24, 36.1], [16.5, 28.6], [9.8, 35.3]], 2.4);
export default {
  name: "trending-up", label: "Trending up", group: "Chevrons & corners", story: "Line climbs up to the right", color: C.base, body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="line"><g data-part="turn">${solid(LINE, C, 1.6)}</g></g>
</svg>`,
  glyph: `
  <g data-part="line"><g data-part="turn"><path d="${LINE}"/></g></g>`,
  line: `
  <g data-part="line"><g data-part="turn"><path class="s" d="${LINE}"/></g></g>`,
  parts: { line: null, turn: "line" },
  motion: [
    { verb: "slide", part: "line", by: [3, -3], hold: 260, material: "whoosh", sfx: "rise" },
    { verb: "pop", part: "turn", scale: 1.06, tone: "none", delay: 300, sfx: "none" },
  ],
  pen: { 0: "M5.5 34.5 L16.6 23.4 L24.4 31.2 L42 13.6 M30 13.2 H42.4 V25.6" },
};

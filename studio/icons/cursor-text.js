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
// The I-beam you see over text, drawn fat.
const BEAM = round([[10, 4], [18.5, 4], [24, 8.4], [29.5, 4], [38, 4], [38, 10.8], [32, 10.8], [27.8, 15], [27.8, 33], [32, 37.2], [38, 37.2], [38, 44], [29.5, 44], [24, 39.6], [18.5, 44], [10, 44], [10, 37.2], [16, 37.2], [20.2, 33], [20.2, 15], [16, 10.8], [10, 10.8]], 2.6);
export default {
  name: "cursor-text", label: "Text cursor", group: "Cursors & actions", story: "Text cursor blinks while someone types", color: C.base, body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beam">${solid(BEAM, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="beam"><path d="${BEAM}"/></g>`,
  line: `
  <g data-part="beam"><path class="s" d="${BEAM}"/></g>`,
  parts: { beam: null },
  motion: [
    { verb: "light", glow: "beam", blink: 2, hold: 260, tone: "none", sfx: "typing" },
  ],
  pen: { 0: "M12 6.5 C19 6.5 24 8 24 14 V34 C24 40 19 41.5 12 41.5 M36 6.5 C29 6.5 24 8 24 14 M24 34 C24 40 29 41.5 36 41.5" },
};

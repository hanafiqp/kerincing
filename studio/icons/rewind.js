import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6638D6", light: "#EDE4FF" };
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
// Two fat triangles pointing left, the front one leading.
const FRONT = round([[4, 24], [21.5, 11], [21.5, 37]], 3);
const BACK = round([[25.5, 24], [43, 11], [43, 37]], 3);
export default {
  name: "rewind", label: "Rewind", group: "Media controls", story: "Arrows rush back, one after the other", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="front">${solid(FRONT, C, 1.6)}</g>
  <g data-part="back">${solid(BACK, C, 1.6)}${gloss(37, 16.5, 4)}</g>
</svg>`,
  glyph: `
  <g data-part="front"><path d="${FRONT}"/></g>
  <g data-part="back"><path d="${BACK}"/></g>`,
  line: `
  <g data-part="front"><path class="s" d="${FRONT}"/></g>
  <g data-part="back"><path class="s" d="${BACK}"/></g>`,
  parts: { front: null, back: null },
  motion: [
    { verb: "slide", part: "front", by: [-3, 0], hold: 160, sfx: "swoosh" },
    { verb: "slide", part: "back", by: [-3, 0], hold: 160, delay: 110, material: "none" },
  ],
  pen: { 0: [26, 5.6], 1: [27.2, 5.6] },
};

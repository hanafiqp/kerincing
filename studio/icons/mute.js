import { solid, gloss } from "./kit.js";
const C = { base: "#7C8CFF", shade: "#5566E0", light: "#E3E7FF", x: "#FF4D5E", xShade: "#D62F40" };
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
// A fat X: a plus sign (arms L long, 2h wide) turned 45 degrees around (cx, cy).
const cross = (cx, cy, L, h) => {
  const pts = [[h, -L], [h, -h], [L, -h], [L, h], [h, h], [h, L], [-h, L], [-h, h], [-L, h], [-L, -h], [-h, -h], [-h, -L]];
  const k = Math.SQRT1_2;
  return pts.map(([x, y]) => [cx + (x - y) * k, cy + (x + y) * k]);
};
// Speaker (box + cone) with a red X where the sound waves would be.
const SPEAKER = round([[4, 17], [11, 17], [21.5, 8.5], [21.5, 39.5], [11, 31], [4, 31]], 2.6);
const X = round(cross(34.5, 24, 9, 2.9), 1.6);
export default {
  name: "mute", label: "Mute", group: "Media controls", story: "Red X pops on, speaker ducks quiet", color: C.base,
  accent: C.x,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="speaker">${solid(SPEAKER, C, 1.6)}${gloss(6, 19, 4.5)}</g>
  <g data-part="x">${solid(X, { base: C.x, shade: C.xShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="speaker"><path d="${SPEAKER}"/></g>
  <g data-part="x"><path d="${X}"/></g>`,
  line: `
  <g data-part="speaker"><path class="s" d="${SPEAKER}"/></g>
  <g data-part="x"><path class="s ac" d="${X}"/></g>`,
  parts: { speaker: null, x: null },
  motion: [
    { verb: "pop", part: "x", scale: 1.35, tone: "pop" },
    { verb: "press", part: "speaker", depth: 1.8, hold: 260, delay: 60, sfx: "none" },
  ],
  pen: { 0: [26, 6.2], 1: "M28.6 18.2 L40.2 29.8 M40.2 18.2 L28.6 29.8" },
};

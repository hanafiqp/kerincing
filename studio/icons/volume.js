import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0B8F80", light: "#D5FBF5" };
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
// A thick arc around (cx, cy) from r1 to r2, between angles a (deg, 0 = right), with round ends.
const arcBand = (cx, cy, r1, r2, a) => {
  const P = (r, d) => { const t = (d * Math.PI) / 180; return `${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))}`; };
  const c = (r2 - r1) / 2;
  return `M${P(r2, -a)} A${r2} ${r2} 0 0 1 ${P(r2, a)} A${c} ${c} 0 0 1 ${P(r1, a)} A${r1} ${r1} 0 0 0 ${P(r1, -a)} A${c} ${c} 0 0 1 ${P(r2, -a)} Z`;
};
// Speaker: a box with a cone opening to the right; two sound waves in front of it.
const SPEAKER = round([[4, 17], [12, 17], [23, 8], [23, 40], [12, 31], [4, 31]], 2.6);
const WAVE1 = arcBand(23, 24, 6.5, 11.5, 46);
const WAVE2 = arcBand(23, 24, 15, 20, 48);
export default {
  name: "volume", label: "Volume", group: "Media controls", story: "Speaker thumps, sound waves push out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="speaker">${solid(SPEAKER, C, 1.6)}${gloss(6, 19, 5)}</g>
  <g data-part="wave1">${solid(WAVE1, C, 1.4)}</g>
  <g data-part="wave2">${solid(WAVE2, C, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="speaker"><path d="${SPEAKER}"/></g>
  <g data-part="wave1"><path d="${WAVE1}"/></g>
  <g data-part="wave2"><path d="${WAVE2}"/></g>`,
  line: `
  <g data-part="speaker"><path class="s" d="${SPEAKER}"/></g>
  <g data-part="wave1"><path class="s" d="${WAVE1}"/></g>
  <g data-part="wave2"><path class="s" d="${WAVE2}"/></g>`,
  parts: { speaker: null, wave1: null, wave2: null },
  motion: [
    { verb: "pop", part: "speaker", scale: 1.1, beats: 2, gap: 120, origin: "100% 50%", sfx: "music" },
    { verb: "pop", part: "wave1", scale: 1.2, origin: "0% 50%", delay: 60, tone: "none" },
    { verb: "pop", part: "wave2", scale: 1.15, origin: "0% 50%", delay: 170, tone: "none" },
  ],
  pen: { 0: [27.2, 6.2], 1: "M28.76 16.57 L30.4 19.13 Q31.33 20.59 31.67 22.3 Q32 24 31.67 25.7 Q31.33 27.41 30.4 28.87 L28.76 31.43", 2: "M34.07 10.15 L36.36 12.85 Q37.46 14.14 38.28 15.63 Q39.09 17.12 39.59 18.75 L39.67 18.99 Q40.17 20.62 40.34 22.31 Q40.5 24 40.34 25.69 Q40.17 27.38 39.67 29.01 L39.59 29.25 Q39.09 30.88 38.28 32.37 Q37.46 33.86 36.36 35.15 L34.07 37.85" },
};

import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A45", shade: "#D95A25", light: "#FFE3D6", lamp: "#FF2E4D", lampShade: "#C81A36" };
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
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Camcorder: a rounded body with a red record lamp, and a lens hood flaring to the right.
const BODY = "M9 11 H26 A5 5 0 0 1 31 16 V32 A5 5 0 0 1 26 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z";
const HOOD = round([[34, 19.5], [44, 12], [44, 36], [34, 28.5]], 2.8);
const LAMP = disc(10.5, 17.5, 3);
export default {
  name: "video-camera", label: "Video camera", group: "Media controls", story: "Record lamp blinks, lens hood zooms", color: C.base,
  accent: C.lamp,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.8)}${gloss(16, 13.2, 9)}
  <rect class="dt" x="16" y="29" width="10" height="3" rx="1.5" fill="${C.shade}"/>
  <path data-part="lamp" d="${LAMP}" fill="${C.lamp}"/>
  <g data-part="hood">${solid(HOOD, C, 1.6)}</g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path data-part="lamp" class="ko" d="${LAMP}"/>
  <path data-part="hood" d="${HOOD}"/>`,
  line: `
  <path class="s" d="${BODY}"/><path data-part="lamp" class="s ac" d="${LAMP}"/>
  <path data-part="hood" class="s" d="${HOOD}"/>`,
  parts: { lamp: null, hood: null },
  motion: [
    { verb: "pop", part: "lamp", scale: 1.45, beats: 2, gap: 140, sfx: "beep" },
    { verb: "pop", part: "hood", scale: 1.18, origin: "0% 50%", delay: 120, tone: "none" },
  ],
  pen: { 0: [9.2, 6.9] },
};

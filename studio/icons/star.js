import { solid, gloss } from "./kit.js";
const C = { base: "#FFC233", shade: "#E09A00", light: "#FFF3B0" };
const CX = 24, CY = 25.5;
const f = (n) => +n.toFixed(2);
const at = (r, deg) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
const star = (R, r, k) => round([...Array(10)].map((_, i) => at(i % 2 ? r : R, i * 36 - 90)), k);
const STAR = star(20.5, 10, 3.4), CORE = star(9, 4.4, 1.6);
// Sparkles that pop on round the star (they do not turn with it).
const SPARK = (x, y, s) => `M${x} ${y - s} Q${x + s * 0.22} ${y - s * 0.22} ${x + s} ${y} Q${x + s * 0.22} ${y + s * 0.22} ${x} ${y + s} Q${x - s * 0.22} ${y + s * 0.22} ${x - s} ${y} Q${x - s * 0.22} ${y - s * 0.22} ${x} ${y - s} Z`;
const SPARKS = `${SPARK(8, 8.5, 4)} ${SPARK(40, 8.5, 4)}`;
export default {
  name: "star", label: "Star", group: "Interface", story: "Star twirls, lights up and sparkles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="sparks" d="${SPARKS}" fill="${C.shade}" opacity="0"/>
  <g data-part="star">${solid(STAR, C, 1.8)}
    <path data-part="core" d="${CORE}" fill="${C.light}" opacity="0"/>
    ${gloss(19, 12, 4)}</g>
</svg>`,
  glyph: `
  <path data-part="sparks" d="${SPARKS}" opacity="0"/>
  <g data-part="star"><path d="${STAR}"/><path data-part="core" class="ko" d="${CORE}" opacity="0"/></g>`,
  line: `
  <path data-part="sparks" d="M8 4.5 V12.5 M4 8.5 H12 M40 4.5 V12.5 M36 8.5 H44" opacity="0"/>
  <g data-part="star"><path class="s" d="${STAR}"/><path data-part="core" class="s lt" d="${CORE}" opacity="0"/></g>`,
  parts: { sparks: null, star: null, core: "star" },
  motion: [
    { verb: "spin", sfx: "sparkle", part: "star", pivot: [CX, CY], turns: 1, duration: 900, sound: "whoosh" },
    { verb: "light", sfx: "none", glow: ["core", "sparks"], hold: 520, tone: "ping", delay: 650 },
  ],
  pen: { 1: [15.2, 7.4] },
};

import { solid, gloss } from "./kit.js";
const C = { base: "#8B6CFF", shade: "#6447E0", light: "#ECE6FF" };
const CX = 24, CY = 24;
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
// Eight chunky teeth (tip r 19.5, root r 14.5).
const pts = [];
for (let i = 0; i < 8; i++) {
  const t = i * 45 - 90;
  pts.push(at(14.5, t - 15), at(19.5, t - 9), at(19.5, t + 9), at(14.5, t + 15), at(14.5, t + 22.5));
}
const GEAR = round(pts, 2.2);
const disc = (r) => `M${CX - r} ${CY} A${r} ${r} 0 1 0 ${CX + r} ${CY} A${r} ${r} 0 1 0 ${CX - r} ${CY} Z`;
export default {
  name: "settings-gear", label: "Settings", group: "Interface", story: "Gear whirs a full turn, clicks still", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="gear">${solid(GEAR, C, 1.6)}
    <path class="dt" d="${disc(10.5)}" fill="none" stroke="${C.shade}" stroke-width="1.6"/>
    <path d="${disc(6)}" fill="${C.light}"/>
    ${gloss(15, 10.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="gear"><path d="${GEAR}"/><path class="ko" d="${disc(6)}"/></g>`,
  line: `
  <g data-part="gear"><path class="s" d="${GEAR}"/><path class="s lt" d="${disc(6)}"/></g>`,
  parts: { gear: null },
  motion: [{ verb: "spin", part: "gear", pivot: [CX, CY], turns: 1, duration: 1100, sound: "whirr", sfx: "cog" }],
  pen: { 1: [19.4, 5.6] },
};

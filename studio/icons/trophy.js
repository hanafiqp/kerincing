import { solid, gloss } from "./kit.js";
const C = { base: "#FFC233", shade: "#D9921A", light: "#FFF1C4", plinth: "#7C5CFF", plinthShade: "#5A3FD6" };
const CUP = "M15 6 H33 A2 2 0 0 1 35 8 V14 A11 11 0 0 1 13 14 V8 A2 2 0 0 1 15 6 Z";
const STEM = "M21.5 24 H26.5 V28.5 C26.5 30.5 29.5 31.5 29.5 33 H18.5 C18.5 31.5 21.5 30.5 21.5 28.5 Z";
const BASE = "M16 32.5 H32 A1.5 1.5 0 0 1 33.5 34 V36 H36 A2.5 2.5 0 0 1 38.5 38.5 V41 A2.5 2.5 0 0 1 36 43.5 H12 A2.5 2.5 0 0 1 9.5 41 V38.5 A2.5 2.5 0 0 1 12 36 H14.5 V34 A1.5 1.5 0 0 1 16 32.5 Z";
const PLAQUE = `x="18" y="38" width="12" height="3.5" rx="1.2"`;
const star = (cx, cy, R, r = R * 0.45) => "M" + Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R;
  return `${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`;
}).join(" L") + " Z";
const STAR = star(24, 14.5, 5);
// Handles: one curve each side, as a stroke (svg, line) or a filled band (glyph).
const HL = [[13.5, 9.5], [10.5, 9.5], [6.5, 9.5], [6.5, 13.5], [6.5, 17.5], [10, 20], [15, 20.5]];
const HR = HL.map(([x, y]) => [48 - x, y]);
// Line layer: smaller handle loops (less open line ink in fun).
const HL_L = [[13.5, 9.5], [11, 9.5], [8.5, 9.5], [8.5, 13], [8.5, 16.5], [11, 18.5], [14.5, 19]];
const HR_L = HL_L.map(([x, y]) => [48 - x, y]);
const curve = (s) => `M${s[0].join(" ")} C${s[1].join(" ")} ${s[2].join(" ")} ${s[3].join(" ")} C${s[4].join(" ")} ${s[5].join(" ")} ${s[6].join(" ")}`;
const band = (s, w = 3) => {
  const pts = [];
  for (const [p0, p1, p2, p3] of [s.slice(0, 4), s.slice(3, 7)]) for (let i = pts.length ? 1 : 0; i <= 12; i++) {
    const t = i / 12, u = 1 - t;
    pts.push([0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]));
  }
  const r = w / 2, f = (v) => +v.toFixed(2), L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    L.push(`${f(p[0] - (dy / l) * r)} ${f(p[1] + (dx / l) * r)}`); R.push(`${f(p[0] + (dy / l) * r)} ${f(p[1] - (dx / l) * r)}`);
  });
  const e = pts[pts.length - 1];
  return `<path d="M${L.join(" L")} L${R.reverse().join(" L")} Z"/><circle cx="${f(pts[0][0])}" cy="${f(pts[0][1])}" r="${r}"/><circle cx="${f(e[0])}" cy="${f(e[1])}" r="${r}"/>`;
};
// Four-point sparkles either side of the stem; they burst outward as the cup shines.
const spark = (cx, cy, R) => { const k = R * 0.32;
  return `M${cx} ${cy - R} Q${cx + k} ${cy - k} ${cx + R} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + R} Q${cx - k} ${cy + k} ${cx - R} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - R} Z`; };
const SPARKS = [spark(7.5, 27.5, 4.2), spark(40.5, 27.5, 4.2)];
const SHINE = `x="16.2" y="8.5" width="3" height="9" rx="1.5" transform="rotate(12 17.7 13)"`;
export default {
  name: "trophy", label: "Trophy", group: "Celebration", story: "The trophy gleams, sparkles burst out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path d="${d}" fill="${C.base}"/>`).join("")}</g>
  <path d="${curve(HL)}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/>
  <path d="${curve(HR)}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/>
  <path d="${STEM}" fill="${C.shade}"/>
  ${solid(BASE, { base: C.plinth, shade: C.plinthShade }, 1.2)}
  <rect ${PLAQUE} fill="${C.light}"/>
  ${solid(CUP, C, 1.4)}
  <path d="${STAR}" fill="${C.light}"/>
  <rect class="hl" ${SHINE} fill="#fff" opacity=".35"/>
  <rect data-part="shine" ${SHINE} fill="#fff" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path d="${d}"/>`).join("")}</g>
  ${band(HL)}${band(HR)}
  <path d="${STEM}"/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/><rect class="ko" ${PLAQUE}/>
  <path class="gap" d="${CUP}"/><path d="${CUP}"/><path class="ko" d="${STAR}"/>
  <rect data-part="shine" class="lit" ${SHINE} opacity="0"/>`,
  line: `
  <g data-part="sparkles" opacity="0">${SPARKS.map((d) => `<path class="s lt" d="${d}"/>`).join("")}</g>
  <path d="${curve(HL_L)}"/><path d="${curve(HR_L)}"/>
  <path class="s" d="${STEM}"/>
  <path class="s" d="${BASE}"/>
  <path class="s" d="${CUP}"/>
  <rect data-part="shine" class="lit" ${SHINE} opacity="0"/>`,
  parts: { sparkles: null, shine: null },
  motion: [{ verb: "light", sfx: "sparkle", glow: "shine", rays: "sparkles", hold: 700, tone: "ping" }],
  pen: { 5: [35, 6.2], 6: [7.4, 6.2] },
};

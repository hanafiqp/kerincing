import { solid } from "./kit.js";
const C = { base: "#7DBB34", shade: "#5A9118", light: "#E2F5C8", water: "#3FA9F5" };
const BODY = "M7 19 H21 A3 3 0 0 1 24 22 V36 A3 3 0 0 1 21 39 H7 A3 3 0 0 1 4 36 V22 A3 3 0 0 1 7 19 Z";
// Handle and spout are tubes, so they are drawn as thick lines.
// The rose (sprinkler head) flares out at the spout tip, facing up and right.
const ROSE = "M32.1 15.3 L32.8 10.5 L40 15.9 L35.7 17.9 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "watering-can", label: "Watering can", group: "Leisure", story: "Can tips forward, water sprinkles down", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="stream" d="M38.5 26 L37.5 41 M41.5 28 V42 M44.5 30 L45.5 41" fill="none" stroke="${C.water}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.6 2.8" opacity="0"/>
  <g data-part="can">
    <path d="M9.5 20 C9.5 9.5 18.5 9.5 18.5 20" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M22 32 L34 16.2" fill="none" stroke="${C.base}" stroke-width="3.8" stroke-linecap="round"/>
    <path d="${ROSE}" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.4" stroke-linejoin="round"/>
    ${solid(BODY, C)}
    <rect class="dt" x="4" y="27" width="20" height="3" fill="${C.light}" opacity=".7"/>
    <rect class="hl" x="7" y="21.5" width="1.8" height="12" rx=".9" fill="#fff" opacity=".35"/></g>
</svg>`,
  glyph: `
  <g data-part="stream" opacity="0">${[[38.5, 26, 37.5, 41], [41.5, 28, 41.5, 42], [44.5, 30, 45.5, 41]].map(([x1, y1, x2, y2]) =>
    [0, 1, 2].map((i) => { const t0 = i / 3, t1 = t0 + 0.18; return bar(x1 + (x2 - x1) * t0, y1 + (y2 - y1) * t0, x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1, 2); }).join("")).join("")}</g>
  <g data-part="can">
    <path d="M7.9 20 C7.9 8 20.1 8 20.1 20 H16.9 C16.9 11 11.1 11 11.1 20 Z"/>
    ${bar(22, 32, 34, 16.2, 3.8)}
    <path d="${ROSE}"/>
    <path d="${BODY}"/><rect class="ko dt" x="4" y="27.5" width="20" height="2"/></g>`,
  line: `
  <g data-part="stream" class="liq" opacity="0"><path d="M38.5 26 L38.2 29 M38 32 L37.8 35 M37.7 38 L37.5 41 M41.5 28 V31 M41.5 34 V37 M41.5 40 V42 M44.5 30 L44.8 33 M45 36 L45.3 39"/></g>
  <g data-part="can">
    <path d="M9.5 20 C9.5 9.5 18.5 9.5 18.5 20"/>
    <path d="M22 31.5 L34 16"/>
    <path class="s" d="${ROSE}"/>
    <path class="s" d="${BODY}"/></g>`,
  parts: { stream: null, can: null },
  motion: [{ verb: "pour", sfx: "water", part: "can", pivot: [16, 30], angle: 24, hold: 800, stream: "stream" }],
  pen: { 3: "M32.57 13 L37.73 16.8", 4: [39.2, 6.2] },
};

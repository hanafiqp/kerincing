import { solid, gloss } from "./kit.js";
const C = { base: "#F25C54", shade: "#C43C36", light: "#FFE0DC", air: "#FFB938" };
// Side view, blowing to the right: round back, barrel, nozzle; the handle hangs below, tilted back.
const BODY = "M13 7 H30.5 A3 3 0 0 1 33.5 10 V22 A3 3 0 0 1 30.5 25 H13 A9 9 0 0 1 13 7 Z";
const NOZZLE = "M31 9.5 H38 A2.5 2.5 0 0 1 40.5 12 V20 A2.5 2.5 0 0 1 38 22.5 H31 Z";
const TILT = `transform="rotate(12 17.5 22)"`;
const HANDLE = `<rect x="13" y="20" width="9" height="21" rx="4"/>`;
const VENT = "M8.5 16 A4.5 4.5 0 1 0 17.5 16 A4.5 4.5 0 1 0 8.5 16 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const AIR = [[42.5, 11, 46.5, 9.5], [43, 16, 47.5, 16], [42.5, 21, 46.5, 22.5]];
export default {
  name: "hair-dryer", label: "Hair dryer", group: "Spa & wellness", story: "Button clicks, warm air whooshes out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="air" opacity="0" fill="none" stroke="${C.air}" stroke-width="2.2" stroke-linecap="round">
    ${AIR.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g ${TILT}>${HANDLE.replace("<rect ", `<rect fill="${C.shade}" `)}
    <rect data-part="button" x="16" y="27" width="3" height="6" rx="1.5" fill="${C.light}"/></g>
  <path class="dt" d="M15 40.5 C14 44 9 44 7 42" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  ${solid(NOZZLE, { base: C.shade, shade: "#9E2B26" }, 1.2)}
  <rect data-part="heat" x="37" y="9.5" width="3.5" height="13" rx="1.6" fill="${C.air}" opacity="0"/>
  ${solid(BODY, C, 1.4)}
  <path d="${VENT}" fill="${C.light}"/>
  <path class="dt" d="M10.5 16 H15.5 M13 13.5 V18.5" fill="none" stroke="${C.shade}" stroke-width="1.2" stroke-linecap="round"/>
  ${gloss(17, 9.5, 12)}
</svg>`,
  glyph: `
  <g data-part="air" opacity="0">${AIR.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  <g ${TILT}>${HANDLE}<rect data-part="button" class="ko" x="16" y="27" width="3" height="6" rx="1.5"/></g>
  <path d="${NOZZLE}"/>
  <rect data-part="heat" class="lit" x="37.5" y="12" width="1.8" height="8" rx=".9" opacity="0"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="${VENT}"/>`,
  line: `
  <g data-part="air" opacity="0">${AIR.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g ${TILT}><rect class="s" x="13" y="20" width="9" height="21" rx="4"/><rect data-part="button" class="s lt" x="16" y="27" width="3" height="6" rx="1.5"/></g>
  <path class="s" d="${NOZZLE}"/>
  <rect data-part="heat" class="lit" x="37.5" y="12.5" width="1.6" height="7" rx=".8" opacity="0"/>
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${VENT}"/>`,
  parts: { air: null, button: null, heat: null },
  motion: [{ verb: "light", press: "button", glow: "heat", rays: "air", hold: 800, tone: "hum" }],
  pen: { 3: [12.8, 5.6], 4: "M17.5 28.3 L17.5 31.7", 7: [6.8, 6.2] },
};

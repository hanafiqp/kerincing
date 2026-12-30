import { solid } from "./kit.js";
const C = { base: "#2F6FE0", shade: "#1E4FB0", light: "#D3E2FF", beam: "#FFD43B" };
// Side view: grip on the left, flared head on the right, glass lens at the front.
const BODY = "M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "flashlight", label: "Flashlight", group: "Leisure", story: "Switch clicks, beam shines out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beam" opacity="0"><path d="M41.5 17 L47.5 11 V37 L41.5 31 Z" fill="${C.beam}" opacity=".5"/></g>
  <g data-part="rays" opacity="0" fill="none" stroke="${C.beam}" stroke-width="2.2" stroke-linecap="round">
    <path d="M43.5 13.5 L46 11"/><path d="M44 24 H47"/><path d="M43.5 34.5 L46 37"/></g>
  <rect data-part="switch" x="12.5" y="14" width="7.5" height="7" rx="2" fill="${C.shade}"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="37.5" y="14" width="4" height="20" rx="1.8" fill="${C.light}"/>
  <rect data-part="lensGlow" x="37.5" y="14" width="4" height="20" rx="1.8" fill="${C.beam}" opacity="0"/>
  <rect class="dt" x="7.5" y="22.5" width="13" height="3" rx="1.5" fill="${C.shade}"/>
  <rect class="dt" x="29" y="17" width="1.6" height="14" rx=".8" fill="${C.light}" opacity=".5"/>
  <rect class="hl" x="8" y="20.4" width="14" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
</svg>`,
  glyph: `
  <g data-part="beam" opacity="0"><path d="M43.5 16 L47.5 12 V36 L43.5 32 Z"/></g>
  <g data-part="rays" opacity="0">${bar(43.5, 13.5, 46, 11)}${bar(44, 24, 47, 24)}${bar(43.5, 34.5, 46, 37)}</g>
  <rect data-part="switch" x="12.5" y="14" width="7.5" height="7" rx="2"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko dt" x="8" y="23" width="12" height="2.2" rx="1.1"/>
  <rect class="ko" x="37" y="16.5" width="2.5" height="15" rx="1.25"/>
  <rect data-part="lensGlow" x="37" y="16.5" width="2.5" height="15" rx="1.25" opacity="0"/>`,
  line: `
  <g data-part="beam" opacity="0"><path d="M44 16 L47.5 12.5 M44 32 L47.5 35.5"/></g>
  <g data-part="rays" opacity="0"><path d="M44.5 24 H47.5"/></g>
  <rect data-part="switch" class="s" x="12.5" y="14" width="7.5" height="7" rx="2"/>
  <path class="s" d="${BODY}"/><path class="dt" d="M9 24 H19"/>
  <path d="M37.5 17.5 V30.5"/>
  <rect data-part="lensGlow" class="lit" x="38.5" y="16" width="3" height="16" rx="1.5" opacity="0"/>`,
  parts: { beam: null, rays: null, lensGlow: null, switch: null },
  motion: [{ verb: "light", press: "switch", glow: ["lensGlow", "beam"], rays: "rays", hold: 700, tone: "none" }],
  pen: { 3: [38.6, 7.2] },
};

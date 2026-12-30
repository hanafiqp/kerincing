import { solid, gloss } from "./kit.js";
const C = {base: "#0CA678",shade: "#087F5B",light: "#E6FCF5",accent: "#E5484D",accentShade: "#B92E33"};
const PAGE = "M10 4 H27 L35 12 V39 A3 3 0 0 1 32 42 H10 A3 3 0 0 1 7 39 V7 A3 3 0 0 1 10 4 Z";
const EAR = "M27 4 V9.5 A2.5 2.5 0 0 0 29.5 12 H35 Z";
const SIGN = "M11 30 C12.5 25 15.5 25 15.5 29.5 C15.5 33 19.5 32 20.5 28 C21 26.5 23 27 23.5 29.5 H26";
const RIBBON = "M29.5 36 L27.5 43.5 L30.5 42.3 L32.5 44 L34 40 L35.5 44 L37.5 42.3 L40.5 43.5 L38.5 36 Z";
export default {
  name: "contract-signature", label: "Signed contract", group: "Files & documents", story: "Seal pops on with a stamp thud", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect class="dt" x="11" y="11" width="12" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <rect class="dt" x="11" y="16.5" width="16" height="2.2" rx="1.1" fill="${C.light}" opacity=".75"/>
  <path d="${SIGN}" fill="none" stroke="${C.light}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <g data-part="seal"><path d="${RIBBON}" fill="${C.accentShade}"/>${solid("M27 33 A7 7 0 1 0 41 33 A7 7 0 1 0 27 33 Z", { base: C.accent, shade: C.accentShade }, 1.2)}
    <circle cx="34" cy="33" r="3" fill="#FFD6D6"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko dt" x="11" y="11" width="12" height="2.4" rx="1.2"/><rect class="ko dt" x="11" y="16.5" width="16" height="2.4" rx="1.2"/>
  <path class="ko" d="M9.8 29.6 C11.6 23.4 16.9 23.2 16.9 29.3 C16.9 31.6 18.8 31.2 19.3 27.7 C20.2 24.4 24.4 24.8 24.8 28.4 H26.3 V30.8 H22.3 C22.1 28.9 21.9 28.6 21.8 28.5 C20.6 33.8 14.2 34.8 14.1 29.6 C14.1 26.4 12.9 27 12.2 30.4 Z"/>
  <g data-part="seal"><path class="gap" d="${RIBBON}"/><path d="${RIBBON}"/><circle class="gap" cx="34" cy="33" r="7"/><circle cx="34" cy="33" r="7"/>
    <circle class="ko" cx="34" cy="33" r="2.8"/></g>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/><path class="dt" d="M12 12 H22 M12 17.5 H26"/>
  <path d="${SIGN}"/>
  <g data-part="seal"><path class="s ac" d="${RIBBON}"/><circle class="s ac" cx="34" cy="33" r="7"/><circle class="dot" cx="34" cy="33" r="1.5"/></g>`,
  parts: { seal: null },
  motion: [{ verb: "pop", part: "seal", scale: 1.3, tone: "beat" }],
  pen: { 0: [2.6, 7.4] },
};

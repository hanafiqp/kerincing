import { solid, gloss } from "./kit.js";
const C = { base: "#EE5B87", shade: "#BE3A62", light: "#FBD0DE", led: "#4BE08A" };
const P = { base: "#FBF8F3", shade: "#D9D1C4" };
const BODY = "M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z";
export default {
  name: "printer", label: "Printer", group: "Front desk", story: "Light blinks, printed page slides out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="page">${solid("M13 20 H35 V34 A1 1 0 0 1 34 35 H14 A1 1 0 0 1 13 34 Z", P, 1.2)}
    <rect x="16" y="29" width="16" height="4" rx="1" fill="${C.base}"/>
    <rect class="dt" x="16" y="25" width="11" height="2" rx="1" fill="${P.shade}"/></g>
  ${solid("M14.5 6 H33.5 A1.5 1.5 0 0 1 35 7.5 V20 H13 V7.5 A1.5 1.5 0 0 1 14.5 6 Z", P, 1.2)}
  <rect class="dt" x="16" y="9.5" width="12" height="2" rx="1" fill="${P.shade}"/><rect class="dt" x="16" y="13.5" width="16" height="2" rx="1" fill="${P.shade}"/>
  ${solid(BODY, C)}${gloss(9, 18.5, 9)}
  <rect class="dt" x="10" y="30" width="28" height="1.8" rx=".9" fill="${C.shade}"/>
  <rect class="dt" x="26" y="21.5" width="5" height="2.2" rx="1.1" fill="${C.light}"/>
  <circle cx="37" cy="22.6" r="2.2" fill="${C.light}"/>
  <circle data-part="led" cx="37" cy="22.6" r="2.2" fill="${C.led}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="page"><rect x="13" y="20" width="22" height="15" rx="3"/><rect class="ko" x="16" y="29" width="16" height="4" rx="1"/></g>
  <path d="M16 6 H32 A3 3 0 0 1 35 9 V20 H13 V9 A3 3 0 0 1 16 6 Z"/>
  <rect class="ko dt" x="16" y="9.5" width="12" height="2" rx="1"/><rect class="ko dt" x="16" y="13.5" width="16" height="2" rx="1"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko dt" x="10" y="30" width="28" height="1.8" rx=".9"/>
  <circle class="ko" cx="37" cy="22.6" r="2.6"/>
  <circle data-part="led" cx="37" cy="22.6" r="1.4" opacity="0"/>`,
  line: `
  <g data-part="page"><rect class="s lt" x="13" y="20" width="22" height="15" rx="3"/><path d="M17 31 H31"/></g>
  <path class="s lt" d="M16 6 H32 A3 3 0 0 1 35 9 V20 H13 V9 A3 3 0 0 1 16 6 Z"/><path class="dt" d="M17 10.5 H27"/>
  <path class="s" d="${BODY}"/><path class="dt" d="M11 30.5 H37"/>
  <circle class="s lt" cx="36.5" cy="22.8" r="2.2"/>
  <circle data-part="led" class="lit" cx="36.5" cy="22.8" r="2.2" opacity="0"/>`,
  parts: { page: null, led: null },
  motion: [
    { verb: "light", glow: "led", blink: 1, hold: 700, tone: "none" },
    { verb: "slide", part: "page", by: [0, 8], hold: 600, delay: 220, material: "drawer" },
  ],
  pen: { 2: [8.6, 5.6], 4: [37.4, 7.4] },
};

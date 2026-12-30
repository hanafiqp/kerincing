import { solid, gloss } from "./kit.js";
const C = { base: "#FFD23F", shade: "#D9A912", light: "#FFF6D1", ink: "#3A3F4B" };
// Overhead gate sign hung on two cables: a big arrow and the gate line beside it.
const SIGN = "M8 12 H40 A4 4 0 0 1 44 16 V30 A4 4 0 0 1 40 34 H8 A4 4 0 0 1 4 30 V16 A4 4 0 0 1 8 12 Z";
const ARROW = "M8.5 20.5 H16 V16.5 L23.5 23 L16 29.5 V25.5 H8.5 Z";
export default {
  name: "gate-sign", label: "Gate sign", group: "Airport", story: "Sign sways, arrow nudges to the gate", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sign">
    <rect x="11" y="4" width="2" height="9" fill="${C.ink}" opacity=".55"/><rect x="35" y="4" width="2" height="9" fill="${C.ink}" opacity=".55"/>
    ${solid(SIGN, C, 1.6)}
    <g data-part="arrow"><path d="${ARROW}" fill="${C.ink}" stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round"/></g>
    <rect x="27.5" y="17.5" width="11" height="3" rx="1.5" fill="${C.ink}"/>
    <rect class="dt" x="27.5" y="25.5" width="7" height="3" rx="1.5" fill="${C.ink}" opacity=".6"/>
    ${gloss(8, 14, 14)}</g>
</svg>`,
  glyph: `
  <g data-part="sign">
    <rect x="11" y="4" width="2" height="9"/><rect x="35" y="4" width="2" height="9"/>
    <path d="${SIGN}"/>
    <g data-part="arrow"><path class="ko" d="${ARROW}"/></g>
    <rect class="ko" x="27.5" y="17.5" width="11" height="3" rx="1.5"/><rect class="ko dt" x="27.5" y="25.5" width="7" height="3" rx="1.5"/></g>`,
  line: `
  <g data-part="sign">
    <path d="M12 4.5 V12 M36 4.5 V12"/>
    <path class="s" d="${SIGN}"/>
    <g data-part="arrow"><path class="s lt" d="${ARROW}"/></g>
    <path d="M28.5 19 H37.5"/><path class="dt" d="M28.5 27 H33.5"/></g>`,
  parts: { sign: null, arrow: "sign" },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 4], style: "swing", amp: 5, cycles: 2, tone: "none" },
    { verb: "slide", sfx: "success", part: "arrow", by: [2.5, 0], hold: 360, material: "none", delay: 80 },
  ],
  pen: { 1: [39.8, 7.4], 2: "M9.8 23 L22 23 M16.36 29.11 L22 23 L16.36 16.89" },
};

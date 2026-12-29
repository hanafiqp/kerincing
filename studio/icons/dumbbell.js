import { solid, gloss } from "./kit.js";
const C = { base: "#4F6BFF", shade: "#3149D6", light: "#DDE3FF", bar: "#FFD9A8" };
// Side on: a grip bar between two pairs of round plates. Inner plates tuck under the outer ones.
const BAR = "M14 21.5 H34 V26.5 H14 Z";
const PLATES_IN = `<rect x="9" y="16" width="7.5" height="16" rx="2.5"/><rect x="31.5" y="16" width="7.5" height="16" rx="2.5"/>`;
const OUT_L = "M7.7 13 H10.3 A3.2 3.2 0 0 1 13.5 16.2 V31.8 A3.2 3.2 0 0 1 10.3 35 H7.7 A3.2 3.2 0 0 1 4.5 31.8 V16.2 A3.2 3.2 0 0 1 7.7 13 Z";
const OUT_R = "M37.7 13 H40.3 A3.2 3.2 0 0 1 43.5 16.2 V31.8 A3.2 3.2 0 0 1 40.3 35 H37.7 A3.2 3.2 0 0 1 34.5 31.8 V16.2 A3.2 3.2 0 0 1 37.7 13 Z";
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
export default {
  name: "dumbbell", label: "Dumbbell", group: "Spa & wellness", story: "Heave! Lifts up and lands with a thud", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bell">
    <path d="${BAR}" fill="${C.bar}"/>
    <rect class="dt" x="20" y="21.5" width="1.4" height="5" fill="#E8B97A"/><rect class="dt" x="23.3" y="21.5" width="1.4" height="5" fill="#E8B97A"/><rect class="dt" x="26.6" y="21.5" width="1.4" height="5" fill="#E8B97A"/>
    ${PLATES_IN.replace(/<rect /g, `<rect fill="${C.shade}" `)}
    ${solid(OUT_L, C, 1.4)}${solid(OUT_R, C, 1.4)}
    ${gloss(6, 15.5, 5)}${gloss(36, 15.5, 5)}</g>
</svg>`,
  glyph: `
  <g data-part="bell">
    <path d="${BAR}"/>
    <rect class="ko dt" x="20" y="22.5" width="1.4" height="3"/><rect class="ko dt" x="26.6" y="22.5" width="1.4" height="3"/>
    ${cls(PLATES_IN, "gap")}${PLATES_IN}
    <path class="gap" d="${OUT_L}"/><path d="${OUT_L}"/><path class="gap" d="${OUT_R}"/><path d="${OUT_R}"/></g>`,
  line: `
  <g data-part="bell">
    <path class="s lt" d="${BAR}"/><path class="dt" d="M24 21.5 V26.5"/>
    ${cls(PLATES_IN, "s")}
    <path class="s" d="${OUT_L}"/><path class="s" d="${OUT_R}"/></g>`,
  parts: { bell: null },
  motion: [{ verb: "slide", part: "bell", by: [0, -7], hold: 260, material: "drawer" }],
};

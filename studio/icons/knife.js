import { solid, gloss } from "./kit.js";
const C = { base: "#EF4F5A", shade: "#C2343E", light: "#FFDDE0", steel: "#E6EBF2", steelShade: "#B6C0CE" };
// Chef's knife, drawn flat (tip left, handle right) and tilted as one piece; it rocks down on its tip to chop.
const BLADE = "M29 18 V29 H12 C7 29 3.5 27.2 2 24.8 C5.5 21 10 18 16 18 Z";
const HANDLE = "M29 20 H42.5 A3.5 3.5 0 0 1 42.5 27 H29 Z";
const TILT = `transform="rotate(-24 24 24)"`;
export default {
  name: "knife", label: "Knife", group: "Kitchen", story: "Knife rocks down on its tip, chop", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="knife"><g ${TILT}>
    ${solid(BLADE, { base: C.steel, shade: C.steelShade }, 1.2)}
    <rect class="dt" x="11" y="26.2" width="17" height="1.4" rx=".7" fill="${C.steelShade}"/>
    ${gloss(14, 19.8, 12)}
    ${solid(HANDLE, C, 1.2)}
    <rect x="28" y="19" width="3.6" height="9" rx="1.4" fill="${C.shade}"/>
    <circle class="dt" cx="36.5" cy="23.5" r="1.1" fill="${C.light}"/><circle class="dt" cx="41" cy="23.5" r="1.1" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="knife"><g ${TILT}>
    <path d="${BLADE}"/>
    <path class="gap" d="${HANDLE}"/><path d="${HANDLE}"/>
    <circle class="ko dt" cx="36.5" cy="23.5" r="1.2"/><circle class="ko dt" cx="41" cy="23.5" r="1.2"/></g></g>`,
  line: `
  <g data-part="knife"><g ${TILT}>
    <path class="s lt" d="${BLADE}"/>
    <path class="s" d="${HANDLE}"/></g></g>`,
  parts: { knife: null },
  // Pivot = the blade tip after the tilt; the heel comes down onto the board with a thunk.
  motion: [{ verb: "press", sfx: "chop", part: "knife", hinge: [4.2, 33.7], angle: 12, material: "stapler" }],
  pen: { 0: [55.4, 6.2], 1: [7.4, 6.2] },
};

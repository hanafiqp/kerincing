import { solid, gloss } from "./kit.js";
const C = { base: "#1FB4A4", shade: "#138879", light: "#D0F3EE", steel: "#EEF2F7", wire: "#9AA7B8" };
// Balloon whisk, drawn upright and tilted as one piece; it beats side to side from the hand.
const CAGE = "M24 3 C33 3 35 12 33 18 C31.5 22.5 27.5 26 26 29 H22 C20.5 26 16.5 22.5 15 18 C13 12 15 3 24 3 Z";
const INNER = "M24 5.5 C31 5.5 32.6 12.5 31 17.5 C29.8 21.2 26.8 24 25.3 26.5 H22.7 C21.2 24 18.2 21.2 17 17.5 C15.4 12.5 17 5.5 24 5.5 Z";
const HANDLE = "M23 27 H25 A3.5 3.5 0 0 1 28.5 30.5 V40.5 A3.5 3.5 0 0 1 25 44 H23 A3.5 3.5 0 0 1 19.5 40.5 V30.5 A3.5 3.5 0 0 1 23 27 Z";
const WIRES = "M24 26 V5.5 M20.5 23 C17 17 17.5 9.5 21 6 M27.5 23 C31 17 30.5 9.5 27 6";
const TILT = `transform="rotate(30 24 24)"`;
export default {
  name: "whisk", label: "Whisk", group: "Kitchen", story: "Whisk beats side to side, clink clink", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="whisk"><g ${TILT}>
    <path d="${CAGE}" fill="${C.steel}"/>
    <path d="${CAGE}" fill="none" stroke="${C.wire}" stroke-width="1.8"/>
    <path d="${WIRES}" fill="none" stroke="${C.wire}" stroke-width="1.8" stroke-linecap="round"/>
    ${solid(HANDLE, C, 1.2)}
    <rect x="20.5" y="27" width="7" height="3.6" rx="1.5" fill="${C.shade}"/>
    ${gloss(21, 33, 2.2)}
    <circle class="dt" cx="24" cy="40.6" r="1.2" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="whisk"><g ${TILT}>
    <path d="${CAGE}"/><path class="ko" d="${INNER}"/><rect x="23" y="5" width="2" height="22" rx="1"/>
    <path class="gap" d="${HANDLE}"/><path d="${HANDLE}"/>
    <circle class="ko dt" cx="24" cy="40.6" r="1.3"/></g></g>`,
  line: `
  <g data-part="whisk"><g ${TILT}>
    <path class="s lt" d="${CAGE}"/><path d="${WIRES}"/>
    <path class="s" d="${HANDLE}"/>
    <circle class="dot dt" cx="24" cy="40.6" r="1"/></g></g>`,
  parts: { whisk: null },
  // Pivot = the end of the handle (in the hand), after the tilt.
  motion: [{ verb: "ring", sfx: "clink", part: "whisk", pivot: [14, 41.3], style: "swing", amp: 14, cycles: 3, tone: "tick" }],
  pen: { 0: [9.8, 5.6], 2: [9.8, 5.6] },
};

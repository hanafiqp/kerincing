import { solid, gloss } from "./kit.js";
const C = { base: "#4AA3F0", shade: "#2B7FCC", light: "#DDEFFF", brass: "#F2B636", brassShade: "#C98A12", cream: "#FFF8EC" };
// Side view: a brass hook screwed to the wall (plate at the left), arm out and tip up.
// A robe hangs from the arm by its loop and sways on it.
const PLATE = "M9 4 A3 3 0 0 1 12 7 V21 A3 3 0 0 1 9 24 A3 3 0 0 1 6 21 V7 A3 3 0 0 1 9 4 Z";
const HOOK = "M12 11 H27 V7.5 A2 2 0 0 1 31 7.5 V11 A5 5 0 0 1 26 16 H12 Z";
const ROBE = "M19.5 19 H28.5 Q32.5 19 33 23 L34.6 40.5 Q34.9 44 31.4 44 H16.6 Q13.1 44 13.4 40.5 L15 23 Q15.5 19 19.5 19 Z";
const COLLAR = "M19.5 19 H28.5 L24 28.5 Z";
const BELT = "M14.4 30 H33.6 L33.9 33.5 H14.1 Z";
export default {
  name: "robe-hook", label: "Robe hook", group: "Hotel room", story: "Robe swings on the brass hook", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="robe">
    <rect x="23.2" y="14" width="1.6" height="5.5" rx=".8" fill="${C.shade}"/>
    ${solid(ROBE, C, 1.2)}
    <path d="${COLLAR}" fill="${C.light}"/>
    <path d="${BELT}" fill="${C.shade}"/>
    <rect class="dt" x="17" y="36" width="5" height="1.6" rx=".8" fill="${C.light}" opacity=".6"/></g>
  ${solid(HOOK, { base: C.brass, shade: C.brassShade }, 1.2)}
  ${solid(PLATE, { base: C.brass, shade: C.brassShade }, 1)}
  <circle class="dt" cx="9" cy="8" r="1.1" fill="${C.brassShade}"/><circle class="dt" cx="9" cy="20" r="1.1" fill="${C.brassShade}"/>
  ${gloss(14, 12.2, 8)}
</svg>`,
  glyph: `
  <g data-part="robe"><rect x="23.2" y="14" width="1.6" height="5.5" rx=".8"/>
    <path d="${ROBE}"/><path class="ko" d="${COLLAR}"/><path class="ko" d="${BELT}"/></g>
  <path class="gap" d="${HOOK}"/><path d="${HOOK}"/><path class="gap" d="${PLATE}"/><path d="${PLATE}"/>`,
  line: `
  <g data-part="robe"><path d="M24 15 V19"/>
    <path class="s" d="${ROBE}"/><path class="s lt" d="${COLLAR}"/><path d="M15 31.8 H33"/></g>
  <path class="s" d="${HOOK}"/><path class="s" d="${PLATE}"/>`,
  parts: { robe: null },
  motion: [{ verb: "ring", part: "robe", pivot: [24, 15], style: "swing", amp: 12, cycles: 3, tone: "none", sfx: "rustle" }],
  pen: { 1: [39.8, 6.2], 2: "M24 19 L24 26.9 M19.99 19.87 L24 26.9 L28.01 19.87", 5: "M9 5.3 L9 22.7" },
};

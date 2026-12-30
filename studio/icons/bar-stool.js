import { solid, gloss } from "./kit.js";
const C = { base: "#9B5DE5", shade: "#7239B8", light: "#EBDDFB", metal: "#9AA6B8", metalShade: "#6E7A8C" };
// Bar stool: a padded round seat on a gas-lift column, a foot ring and a round base. Someone sits: the seat sinks and springs back.
const SEAT = "M9 10 A5 5 0 0 1 14 5 H34 A5 5 0 0 1 39 10 V11.5 A4 4 0 0 1 35 15.5 H13 A4 4 0 0 1 9 11.5 Z";
const COLUMN = `x="20" y="13" width="8" height="26" rx="1.5"`;
const RING = "M14 29 H34 A1.75 1.75 0 0 1 34 32.5 H14 A1.75 1.75 0 0 1 14 29 Z";
const BASE = "M12 41.5 C12 39.3 17 38 24 38 C31 38 36 39.3 36 41.5 A2 2 0 0 1 34 43.5 H14 A2 2 0 0 1 12 41.5 Z";
export default {
  name: "bar-stool", label: "Bar stool", group: "Restaurant & bar", story: "Seat sinks under a sitter, springs up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${COLUMN} fill="${C.metal}"/><rect class="sh" x="25.5" y="13" width="2.5" height="26" fill="${C.metalShade}"/>
  <path d="${RING}" fill="${C.metal}"/>
  ${solid(BASE, { base: C.metal, shade: C.metalShade }, 1.2)}
  <g data-part="seat"><g data-part="cushion">${solid(SEAT, C, 1.6)}
    <rect class="dt" x="12" y="11" width="24" height="1.6" rx=".8" fill="${C.shade}"/>
    ${gloss(15, 8, 10)}</g></g>
</svg>`,
  glyph: `
  <rect ${COLUMN}/>
  <path class="gap" d="${RING}"/><path d="${RING}"/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>
  <g data-part="seat"><g data-part="cushion"><path class="gap" d="${SEAT}"/><path d="${SEAT}"/>
    <rect class="ko dt" x="12" y="11" width="24" height="1.6" rx=".8"/></g></g>`,
  line: `
  <rect class="s lt" ${COLUMN}/>
  <path d="M14 30.75 H34"/>
  <path class="s" d="${BASE}"/>
  <g data-part="seat"><g data-part="cushion"><path class="s" d="${SEAT}"/></g></g>`,
  parts: { seat: null, cushion: "seat" },
  motion: [{ verb: "press", sfx: "squeak", part: "seat", depth: 3.5, hold: 160, squash: "cushion" }],
  pen: { 0: [13.4, 5.6], 2: "M13.33 41.73 L15.75 41.34 Q18.17 40.96 20.62 40.87 L21.08 40.85 Q24 40.75 26.92 40.85 L27.38 40.87 Q29.83 40.96 32.25 41.34 L34.67 41.73", 3: [20.6, 5.7] },
};

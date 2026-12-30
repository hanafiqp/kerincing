import { solid } from "./kit.js";
const C = { base: "#E9A24C", shade: "#C07A2A", light: "#FFE6C2", stitch: "#E5484D" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Bat drawn upright with its knob at (14, 42), then leaned 35 degrees right around the knob.
const TILT = `transform="rotate(35 14 42)"`;
const BAT = "M14 4 C17.2 4 18.8 6 18.8 9 V16 C18.8 22 15.7 27 15.7 32 V40 H12.3 V32 C12.3 27 9.2 22 9.2 16 V9 C9.2 6 10.8 4 14 4 Z";
const KNOB = "M10.5 41.5 A1.6 1.6 0 0 1 12.1 39.9 H15.9 A1.6 1.6 0 0 1 17.5 41.5 A1.6 1.6 0 0 1 15.9 43.1 H12.1 A1.6 1.6 0 0 1 10.5 41.5 Z";
// Baseball with its two curved stitch seams.
const BX = 37.5, BY = 35, BR = 6.5;
const BALL = disc(BX, BY, BR);
const SEAMS = `M${BX - 4.4} ${BY - 5.2} C${BX - 1.6} ${BY - 2} ${BX - 1.6} ${BY + 2} ${BX - 4.4} ${BY + 5.2} M${BX + 4.4} ${BY - 5.2} C${BX + 1.6} ${BY - 2} ${BX + 1.6} ${BY + 2} ${BX + 4.4} ${BY + 5.2}`;
export default {
  name: "baseball", label: "Baseball", group: "Sports", story: "Bat swings and cracks the ball away", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bat"><g ${TILT}>
    ${solid(BAT, C, 1.2)}<path d="${KNOB}" fill="${C.shade}"/>
    <rect class="dt" x="12.3" y="33" width="3.4" height="6" fill="${C.shade}" opacity=".5"/>
    <path class="hl" d="M11.4 9 V16" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g></g>
  <g data-part="ball"><circle class="sh" cx="${BX}" cy="${BY + 1.2}" r="${BR}" fill="#D9CFC0"/><path d="${BALL}" fill="#FFF8EC"/>
    <path d="${SEAMS}" fill="none" stroke="${C.stitch}" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="bat"><g ${TILT}><path d="${BAT}"/><path d="${KNOB}"/></g></g>
  <g data-part="ball"><path d="${BALL}"/>
    <path class="ko dt" d="M${BX - 4.9} ${BY - 4.6} C${BX - 2.4} ${BY - 2} ${BX - 2.4} ${BY + 2} ${BX - 4.9} ${BY + 4.6} L${BX - 3.7} ${BY + 5.5} C${BX - 0.8} ${BY + 2} ${BX - 0.8} ${BY - 2} ${BX - 3.7} ${BY - 5.5} Z"/>
    <path class="ko dt" d="M${BX + 4.9} ${BY - 4.6} C${BX + 2.4} ${BY - 2} ${BX + 2.4} ${BY + 2} ${BX + 4.9} ${BY + 4.6} L${BX + 3.7} ${BY + 5.5} C${BX + 0.8} ${BY + 2} ${BX + 0.8} ${BY - 2} ${BX + 3.7} ${BY - 5.5} Z"/></g>`,
  line: `
  <g data-part="bat"><g ${TILT}><path class="s" d="${BAT}"/><path class="s" d="${KNOB}"/></g></g>
  <g data-part="ball"><path class="s lt" d="${BALL}"/><path d="${SEAMS}"/></g>`,
  parts: { bat: null, ball: null },
  motion: [
    { verb: "ring", sfx: "swoosh", part: "bat", pivot: [14, 42], style: "swing", amp: 18, cycles: 1, tone: "none" },
    { verb: "slide", sfx: "crack", part: "ball", by: [2, -13], hold: 140, material: "none", delay: 150 },
  ],
  pen: { 0: [7.4, 6.2], 1: "M11.8 41.5 L16.2 41.5" },
};

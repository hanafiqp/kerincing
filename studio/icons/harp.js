import { solid, gloss } from "./kit.js";
const C = { base: "#E2A23B", shade: "#B67818", light: "#FFF1D2", note: "#9B6CF5" };
// Concert harp from the side: the straight pillar on the left, the curved neck on top, the
// soundboard slanting down to the base, strings between. Plucked, it shimmers and a note floats up.
const FRAME = "M5 43.5 V10 C5 5.5 9 4 13 6 C19 9 24 9.5 30 6.5 C34 4.5 38 3 41 5 C43.5 6.8 43 10 40.5 11.5 L17 43.5 Z";
const FIELD = "M10.5 14 C16 14.4 22 15 28 12.5 C31 11.2 33 10.8 34.6 11.3 L14.2 38.5 H10.5 Z";
const STR = "M15 14.6 V36.5 M21 15 V28.6 M27 13 V20.6";
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(35, 19);
export default {
  name: "harp", label: "Harp", group: "Music", story: "Strings rippled, the harp shimmers", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="harp">
    <path class="sh" d="${FRAME}" fill="${C.shade}" transform="translate(0 1.4)"/>
    <path d="${FRAME} ${FIELD}" fill="${C.base}" fill-rule="evenodd"/>
    <path d="${FIELD}" fill="${C.light}"/>
    <path d="${STR}" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M12.5 14.2 V38 M18 15 V32.6 M24 14.6 V24.8 M30 11.8 V16.6" stroke="${C.shade}" stroke-width=".8" stroke-linecap="round" opacity=".7"/>
    <rect x="3.5" y="40.5" width="16" height="3.5" rx="1.5" fill="${C.shade}"/>
    <path class="hl" d="M7.2 36 V12" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="harp"><path d="${FRAME}"/><path class="ko" d="${FIELD}"/>
    <path d="M14.2 14.6 H15.8 V36.5 H14.2 Z M20.2 15 H21.8 V28.6 H20.2 Z M26.2 13 H27.8 V20.6 H26.2 Z"/></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="harp"><path class="s" d="${FRAME}"/><path class="s lt" d="${FIELD}"/><path d="${STR}"/></g>`,
  parts: { note: null, harp: null },
  motion: [
    { verb: "ring", sfx: "strum", part: "harp", pivot: [11, 44], style: "swing", amp: 3, cycles: 2 },
    { verb: "light", glow: "note", tone: "none", delay: 120 },
  ],
  pen: { 1: [83.6, 7.4], 2: [78.8, 6.3] },
};

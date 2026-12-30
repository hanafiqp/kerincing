import { solid, gloss } from "./kit.js";
const C = { base: "#3FB8C9", shade: "#1F8C9C", light: "#E2F7FA", comb: "#FF8A4F", combShade: "#D9602A", hole: "#8A3518", note: "#FFB938" };
// Harmonica seen from the mouth side: a metal cover plate above and below, and the wider comb
// between them with its row of blow holes. It slides along the lips and a note pops out.
const TOP = "M7 14.5 H41 A2 2 0 0 1 43 16.5 V21.5 H5 V16.5 A2 2 0 0 1 7 14.5 Z";
const BOTTOM = "M5 31 H43 V36 A2 2 0 0 1 41 38 H7 A2 2 0 0 1 5 36 Z";
const COMB = "M5 21.5 H43 A2 2 0 0 1 45 23.5 V29 A2 2 0 0 1 43 31 H5 A2 2 0 0 1 3 29 V23.5 A2 2 0 0 1 5 21.5 Z";
const HOLES = [10, 17, 24, 31, 38];
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(30, 1);
export default {
  name: "harmonica", label: "Harmonica", group: "Music", story: "Slides along the lips, a reedy chord", color: C.base, accent: C.comb,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="harmonica">
    ${solid(BOTTOM, C, 1.6)}<path d="${TOP}" fill="${C.base}"/>
    ${solid(COMB, { base: C.comb, shade: C.combShade }, 1.2)}
    ${HOLES.map((x) => `<rect x="${x - 1.7}" y="23.6" width="3.4" height="5.2" rx="1" fill="${C.hole}"/>`).join("")}
    <circle class="dt" cx="10" cy="18.2" r="1" fill="${C.shade}"/><circle class="dt" cx="38" cy="18.2" r="1" fill="${C.shade}"/>
    ${gloss(14, 16.4, 18)}</g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="harmonica"><path d="${TOP}"/><path d="${BOTTOM}"/><path class="gap" d="${COMB}"/><path d="${COMB}"/>
    ${HOLES.map((x) => `<rect class="ko" x="${x - 1.7}" y="23.4" width="3.4" height="5.6" rx="1"/>`).join("")}</g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="harmonica"><path class="s" d="${TOP}"/><path class="s" d="${BOTTOM}"/><path class="s ac" d="${COMB}"/>
    <path d="${HOLES.map((x) => `M${x} 24.3 V28.2`).join(" ")}"/></g>`,
  parts: { note: null, harmonica: null },
  motion: [
    { verb: "slide", sfx: "reed", part: "harmonica", by: [-2, 0], hold: 360, material: "none" },
    { verb: "light", glow: "note", tone: "none", delay: 150 },
  ],
  pen: { 1: [25.4, 6.4], 2: [48.2, 6.4] },
};

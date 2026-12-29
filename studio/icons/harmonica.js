import { solid, gloss } from "./kit.js";
const C = { base: "#3FB8C9", shade: "#1F8C9C", light: "#E2F7FA", comb: "#FF7B54", note: "#FFB938" };
// Harmonica from the front: two metal cover plates and the coloured comb between them,
// a row of holes along it. It slides along the lips and a note pops out.
const BODY = "M7.5 14 H40.5 A3.5 3.5 0 0 1 44 17.5 V30.5 A3.5 3.5 0 0 1 40.5 34 H7.5 A3.5 3.5 0 0 1 4 30.5 V17.5 A3.5 3.5 0 0 1 7.5 14 Z";
// The comb shows through four square holes in the front plate.
const HOLES = [8, 17, 26, 35];
const hole = (x) => `x="${x}" y="21" width="5" height="6" rx="1.2"`;
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(30, 1);
export default {
  name: "harmonica", label: "Harmonica", group: "Music", story: "Slides along the lips, a reedy chord", color: C.base, accent: C.comb,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="harmonica">
    ${solid(BODY, C, 1.6)}
    ${HOLES.map((x) => `<rect ${hole(x)} fill="${C.comb}"/><rect class="dt" x="${x}" y="25" width="5" height="2" rx="1" fill="${C.shade}" opacity=".5"/>`).join("")}
    <rect class="dt" x="8" y="31" width="32" height="1" rx=".5" fill="${C.shade}"/>
    ${gloss(8, 15.8, 22)}</g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="harmonica"><path d="${BODY}"/>${HOLES.map((x) => `<rect class="ko" ${hole(x)}/>`).join("")}</g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="harmonica"><path class="s" d="${BODY}"/>${HOLES.map((x) => `<rect class="s ac" ${hole(x)}/>`).join("")}</g>`,
  parts: { note: null, harmonica: null },
  motion: [
    { verb: "slide", sfx: "horn", part: "harmonica", by: [-4, 0], hold: 360, material: "none" },
    { verb: "light", glow: "note", tone: "none", delay: 150 },
  ],
};

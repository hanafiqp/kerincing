import { solid, gloss } from "./kit.js";
const C = { base: "#36B3C9", shade: "#1E8EA3", light: "#D5F3F8", paper: "#FFF8E8", crease: "#C9BFA6" };
const BODY = "M11 16 H37 L34.6 40.6 A3.6 3.6 0 0 1 31 44 H17 A3.6 3.6 0 0 1 13.4 40.6 Z";
// Lid with a grip on top, hinged at the back right corner.
const LID = "M11 10.5 H19 V8.5 A2.5 2.5 0 0 1 21.5 6 H26.5 A2.5 2.5 0 0 1 29 8.5 V10.5 H37 A3 3 0 0 1 37 16.5 H11 A3 3 0 0 1 11 10.5 Z";
// A crumpled paper ball waiting inside, under the lid.
const BALL = "M18 13.5 A4.5 4.5 0 1 1 18 22.5 A4.5 4.5 0 1 1 18 13.5 Z";
export default {
  name: "trash-bin", label: "Trash", group: "Interface", story: "Lid flips up, paper ball peeks out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ball"><path d="${BALL}" fill="${C.paper}"/>
    <path class="dt" d="M15.5 16.5 L18 18.5 L20.5 16 M17 21 L18.5 18.5" fill="none" stroke="${C.crease}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="can">${solid(BODY, C)}
    <rect class="dt" x="18.5" y="21" width="2" height="18" rx="1" fill="${C.shade}"/>
    <rect class="dt" x="27.5" y="21" width="2" height="18" rx="1" fill="${C.shade}"/>
    ${gloss(15, 19, 4)}</g>
  <g data-part="lid">${solid(LID, C, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="ball"><path d="${BALL}"/></g>
  <g data-part="can"><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <rect class="ko dt" x="18.5" y="21" width="2" height="18" rx="1"/><rect class="ko dt" x="27.5" y="21" width="2" height="18" rx="1"/></g>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <g data-part="ball"><path class="s lt" d="${BALL}"/></g>
  <g data-part="can"><path class="s" d="${BODY}"/><path class="dt" d="M19.5 22 V38 M28.5 22 V38"/></g>
  <g data-part="lid"><path class="s" d="${LID}"/></g>`,
  parts: { ball: null, can: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [40, 16.5], angle: 20, reveal: "ball", revealBy: -5.5, squash: "can", hold: 420, material: "hard" }],
  pen: { 1: [34.4, 7], 3: [26.6, 5.9] },
};

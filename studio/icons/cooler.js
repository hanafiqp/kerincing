import { solid, gloss } from "./kit.js";
const C = { base: "#20A46B", shade: "#147A4D", light: "#C8F1DC", lid: "#EEF8F2", lidShade: "#BFDCCD", can: "#F45B69" };
// Picnic cooler: green tub with side grips, white lid hinged at the back, a latch over the front.
const BODY = "M8 23 H40 V37 A4 4 0 0 1 36 41 H12 A4 4 0 0 1 8 37 Z";
const LID = "M10 14 H38 A3 3 0 0 1 41 17 V21.5 A1.5 1.5 0 0 1 39.5 23 H8.5 A1.5 1.5 0 0 1 7 21.5 V17 A3 3 0 0 1 10 14 Z";
export default {
  name: "cooler", label: "Cooler", group: "Leisure", story: "Latch flips, lid opens, a cold can peeks out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="sh" x="4" y="28.5" width="40" height="3" rx="1.5" fill="${C.shade}"/>
  <rect x="4" y="27" width="40" height="3" rx="1.5" fill="${C.shade}"/>
  <g data-part="body">${solid(BODY, C)}
    <rect class="dt" x="8" y="34" width="32" height="2" fill="${C.shade}" opacity=".5"/>
        ${gloss(16, 30, 9)}</g>
  <g data-part="can"><rect x="23" y="16.5" width="6" height="6.5" rx="1.5" fill="${C.can}"/>
    <rect class="dt" x="23" y="18.6" width="6" height="1.6" fill="#fff" opacity=".5"/></g>
  <g data-part="lid">
    ${solid(LID, { base: C.lid, shade: C.lidShade }, 1.6)}
    ${gloss(10, 16.2, 10)}
    <g data-part="latch"><rect x="21.5" y="20" width="5" height="7" rx="1.6" fill="${C.shade}"/></g></g>
</svg>`,
  glyph: `
  <rect x="4" y="27" width="40" height="3" rx="1.5"/>
  <g data-part="body"><path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko dt" x="8" y="34" width="32" height="1.8"/></g>
  <g data-part="can"><rect x="23" y="16.5" width="6" height="6.5" rx="1.5"/><rect class="ko dt" x="23" y="18.6" width="6" height="1.6"/></g>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/>
    <g data-part="latch"><rect class="gap" x="21.5" y="20" width="5" height="7" rx="1.5"/><rect x="21.5" y="20" width="5" height="7" rx="1.5"/><rect class="ko dt" x="23" y="23" width="2" height="2.4" rx="1"/></g></g>`,
  line: `
  <rect class="s" x="4" y="26.5" width="6" height="4" rx="2"/><rect class="s" x="38" y="26.5" width="6" height="4" rx="2"/>
  <g data-part="body"><path class="s" d="${BODY}"/><path class="dt" d="M8 35 H40"/></g>
  <g data-part="can"><rect class="s lt" x="23" y="16.5" width="6" height="6.5" rx="1.5"/></g>
  <g data-part="lid"><path class="s lt" d="${LID}"/>
    <g data-part="latch"><rect class="s" x="21.5" y="20" width="5" height="7" rx="1.5"/></g></g>`,
  parts: { body: null, can: null, lid: null, latch: "lid" },
  motion: [{ verb: "open", part: "lid", hinge: [7, 23], angle: -22, lift: [0, -0.5], hold: 500, latches: "latch", reveal: "can", revealBy: -0.6, material: "hard" }],
  pen: { 2: [53.6, 6.8], 5: [20, 6.2] },
};

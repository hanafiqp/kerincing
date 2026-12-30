import { solid, gloss } from "./kit.js";
const C = { base: "#FF7F6B", shade: "#D95A47", light: "#FFE1DB" };
// Open earbud case seen from the front: the lid stands open behind, two buds peek out of the case.
// The buds lift out and the case light chimes as they pair.
const LID = "M14 7 H34 A6 6 0 0 1 40 13 V24 H8 V13 A6 6 0 0 1 14 7 Z";
const BODY = "M6 22 H42 V32 A8 8 0 0 1 34 40 H14 A8 8 0 0 1 6 32 Z";
const BUD_L = `x="14" y="14" width="7" height="14" rx="3.5"`;
const BUD_R = `x="27" y="14" width="7" height="14" rx="3.5"`;
const LED = `cx="24" cy="31" r="1.8"`;
export default {
  name: "earbuds", label: "Earbuds", group: "Devices", story: "Buds lift out, pairing chime", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LID}" fill="${C.shade}"/>
  <g data-part="buds"><rect ${BUD_L} fill="#FFF8EE"/><rect ${BUD_R} fill="#FFF8EE"/>
    <rect class="dt" x="16" y="16.5" width="3" height="3" rx="1.5" fill="${C.light}"/><rect class="dt" x="29" y="16.5" width="3" height="3" rx="1.5" fill="${C.light}"/></g>
  ${solid(BODY, C, 1.6)}
  <circle ${LED} fill="${C.shade}"/>
  <circle data-part="led" ${LED} fill="#7CFF8A" opacity="0"/>
  ${gloss(10, 24.5, 8)}
</svg>`,
  glyph: `
  <path d="${LID}"/>
  <g data-part="buds"><rect class="ko" ${BUD_L}/><rect class="ko" ${BUD_R}/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><circle class="ko" ${LED}/>
  <circle data-part="led" cx="24" cy="31" r="2.6" opacity="0"/>`,
  line: `
  <path class="s" d="${LID}"/>
  <g data-part="buds"><rect class="s lt" ${BUD_L}/><rect class="s lt" ${BUD_R}/></g>
  <path class="s" d="${BODY}"/><circle class="dot" ${LED}/>
  <circle data-part="led" class="lit" cx="24" cy="31" r="2.4" opacity="0"/>`,
  parts: { buds: null, led: null },
  motion: [
    { verb: "slide", part: "buds", by: [0, -5], hold: 550, material: "none" },
    { verb: "light", sfx: "success", glow: "led", hold: 450, delay: 220 },
  ],
  pen: { 0: [11.6, 6.6], 3: [41.6, 7.1] },
};

import { solid, gloss } from "./kit.js";
const C = { base: "#F43F5E", shade: "#C92443", light: "#FFE1E7", cross: "#FFFFFF", plaster: "#F4A261", plasterShade: "#D9843F" };
// A carry case: handle on the lid, clasp on the lid's front edge, cross on the body. A plaster rises from inside.
const HANDLE = "M16 15 V11 A4 4 0 0 1 20 7 H28 A4 4 0 0 1 32 11 V15 H28.5 V11.5 A1 1 0 0 0 27.5 10.5 H20.5 A1 1 0 0 0 19.5 11.5 V15 Z";
const LID = "M9 14 H39 A4 4 0 0 1 43 18 V22 H5 V18 A4 4 0 0 1 9 14 Z";
const BODY = "M5 22 H43 V38 A4 4 0 0 1 39 42 H9 A4 4 0 0 1 5 38 Z";
const CROSS = "M21.75 25.5 H26.25 V29.75 H30.5 V34.25 H26.25 V38.5 H21.75 V34.25 H17.5 V29.75 H21.75 Z";
const LATCH = `x="20.5" y="19" width="7" height="5.5" rx="1.6"`;
const PLASTER = `x="14" y="15" width="20" height="6" rx="3"`;
const PTILT = "rotate(-10 24 18)";
export default {
  name: "first-aid-kit", label: "First aid kit", group: "Health", story: "Clasp flips, lid opens, plaster rises", color: C.base, accent: C.plaster,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="plaster"><rect ${PLASTER} transform="${PTILT}" fill="${C.plaster}"/><rect x="20.5" y="15.8" width="7" height="4.4" rx="1" transform="${PTILT}" fill="${C.light}"/></g>
  <g data-part="body">${solid(BODY, C, 1.6)}<path d="${CROSS}" fill="${C.cross}"/></g>
  <g data-part="lid"><path d="${HANDLE}" fill="${C.shade}"/>${solid(LID, C, 1.2)}${gloss(10, 16, 9)}
    <g data-part="latch"><rect ${LATCH} fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="plaster"><rect ${PLASTER} transform="${PTILT}"/></g>
  <g data-part="body"><path d="${BODY}"/><path class="ko" d="${CROSS}"/></g>
  <g data-part="lid"><path d="${HANDLE}"/><path class="gap" d="${LID}"/><path d="${LID}"/>
    <g data-part="latch"><rect class="gap" ${LATCH}/><rect ${LATCH}/></g></g>`,
  line: `
  <g data-part="plaster"><rect class="s ac" ${PLASTER} transform="${PTILT}"/></g>
  <g data-part="body"><path class="s" d="${BODY}"/><path class="s lt" d="${CROSS}"/></g>
  <g data-part="lid"><path class="s" d="${HANDLE}"/><path class="s" d="${LID}"/>
    <g data-part="latch"><rect class="s lt" ${LATCH}/></g></g>`,
  parts: { plaster: null, body: null, lid: null, latch: "lid" },
  motion: [{ verb: "open", part: "lid", hinge: [5, 22], angle: -22, lift: [0, -1], latches: "latch", reveal: "plaster", revealBy: -7, hold: 380, material: "hard" }],
  pen: { 0: "M32.7 18 L15.3 18", 1: [45.2, 7.4], 2: "M24 26.63 L24 37.37 M18.63 32 L29.37 32", 3: "M17.72 13.88 L18.07 10.56 Q18.14 9.93 18.6 9.5 Q19.07 9.06 19.69 8.94 L19.83 8.91 Q20.59 8.75 21.37 8.75 L26.63 8.75 Q27.41 8.75 28.17 8.91 Q28.93 9.06 29.42 9.67 L29.52 9.79 Q30.11 10.52 30.15 11.45 L30.26 13.78", 4: [27.2, 6.4] },
};

import { solid, gloss } from "./kit.js";
const C = {base: "#4D8BF5",shade: "#2F6AD0",light: "#DCE8FF"};
const PAGE = "M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const EAR = "M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z";
// The back is drawn unmirrored: it folds out over the centre line, so its cut corner lands top-left, like a real page turned over.
export default {
  name: "document", label: "Document", group: "Files & documents", story: "Page flips over to its back and returns", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="front">${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
    <rect x="15" y="14" width="9" height="3" rx="1.5" fill="${C.light}"/>
    <rect x="15" y="21" width="17" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
    <rect class="dt" x="15" y="27" width="13" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/></g>
  <g data-part="back" opacity="0">${solid(PAGE, { base: C.shade, shade: C.shade }, 0)}</g>
</svg>`,
  glyph: `
  <g data-part="front"><path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
    <rect class="ko" x="15" y="14" width="9" height="3" rx="1.5"/>
    <rect class="ko" x="15" y="21" width="17" height="2.4" rx="1.2"/><rect class="ko dt" x="15" y="27" width="13" height="2.4" rx="1.2"/></g>
  <g data-part="back" opacity="0"><path d="${PAGE}"/></g>`,
  line: `
  <g data-part="front"><path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/><path d="M16 15.5 H23 M16 22 H31"/><path class="dt" d="M16 28 H27"/></g>
  <g data-part="back" opacity="0"><path class="s" d="${PAGE}"/></g>`,
  parts: { front: null, back: null },
  motion: [{ verb: "open", sfx: "rustle", part: "front", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, back: "back", hold: 500, material: "paper" }],
  pen: { 0: [33.8, 7.4] },
};

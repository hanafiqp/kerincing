import { solid, gloss } from "./kit.js";
const C = {base: "#E5484D",shade: "#B92E33",light: "#FFE1E1"};
const BACK = "M18 4 H32 L39 11 V35 A3 3 0 0 1 36 38 H18 A3 3 0 0 1 15 35 V7 A3 3 0 0 1 18 4 Z";
const FRONT = "M12 10 H26 L33 17 V41 A3 3 0 0 1 30 44 H12 A3 3 0 0 1 9 41 V13 A3 3 0 0 1 12 10 Z";
const EAR = "M26 10 V14.5 A2.5 2.5 0 0 0 28.5 17 H33 Z";
// No letters allowed in the drawing, so the label strip and the red color say PDF.
export default {
  name: "pdf-file", label: "PDF file", group: "Files & documents", story: "Back page fans out, red label pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheet">${solid(BACK, { base: C.shade, shade: C.shade }, 0)}</g>
  ${solid(FRONT, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect class="dt" x="13" y="17" width="11" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
  <rect class="dt" x="13" y="21.5" width="15" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
  <g data-part="label">${solid("M7.5 27 H24.5 A2.5 2.5 0 0 1 27 29.5 V34.5 A2.5 2.5 0 0 1 24.5 37 H7.5 A2.5 2.5 0 0 1 5 34.5 V29.5 A2.5 2.5 0 0 1 7.5 27 Z", { base: C.light, shade: C.shade }, 1.2)}</g>
</svg>`,
  glyph: `
  <g data-part="sheet"><path class="t2" d="${BACK}"/></g>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko dt" x="13" y="17" width="11" height="2.4" rx="1.2"/><rect class="ko dt" x="13" y="21.5" width="15" height="2.4" rx="1.2"/>
  <g data-part="label"><rect class="gap" x="5" y="27" width="22" height="10" rx="2.5"/><rect x="5" y="27" width="22" height="10" rx="2.5"/>
    <rect class="ko" x="9" y="30.8" width="14" height="2.4" rx="1.2"/></g>`,
  line: `
  <g data-part="sheet"><path class="s" d="${BACK}"/></g>
  <path class="s" d="${FRONT}"/><path class="s lt" d="${EAR}"/><path class="dt" d="M14 18 H24 M14 22.5 H27"/>
  <g data-part="label"><rect class="s lt" x="5" y="27" width="22" height="10" rx="2.5"/></g>`,
  parts: { sheet: null, label: null },
  motion: [
    { verb: "slide", part: "sheet", by: [4, -2], hold: 380, material: "none", sfx: "rustle" },
    { verb: "pop", part: "label", scale: 1.25, delay: 260 },
  ],
  pen: { 0: [26, 7.4] },
};

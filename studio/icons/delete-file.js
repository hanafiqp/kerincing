import { solid, gloss } from "./kit.js";
const C = {base: "#FF6B5B",shade: "#D94A3D",light: "#FFE3DE"};
const LEFT = "M14 5 H24 L21.5 11 L26 17 L22 24 L26 31 L22.5 37 L25 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const RIGHT = "M24 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H25 L22.5 37 L26 31 L22 24 L26 17 L21.5 11 Z";
const EAR = "M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z";
export default {
  name: "delete-file", label: "Delete file", group: "Files & documents", story: "Page rips in two down the middle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheet">
    <g data-part="left">${solid(LEFT, C, 1.5)}<rect class="dt" x="14.5" y="18" width="5" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/></g>
    <g data-part="right">${solid(RIGHT, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
      <rect class="dt" x="28" y="18" width="5.5" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
      <path d="M24 5 L21.5 11 L26 17 L22 24 L26 31 L22.5 37 L25 43" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linejoin="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="sheet">
    <g data-part="left"><path d="${LEFT}"/></g>
    <g data-part="right"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/></g></g>`,
  line: `
  <g data-part="sheet">
    <g data-part="left"><path class="s" d="${LEFT}"/><path class="dt" d="M15 19 H19"/></g>
    <g data-part="right"><path class="s" d="${RIGHT}"/><path class="s lt" d="${EAR}"/><path class="dt" d="M28.5 19 H33"/></g></g>`,
  parts: { sheet: null, left: "sheet", right: "sheet" },
  motion: [{ verb: "tear", a: "left", b: "right", whole: "sheet", hingeA: [11, 43], hingeB: [37, 43], angleA: -9, angleB: 13, driftB: [3, 2] }],
  pen: { 0: [92, 7.3], 2: [24.2, 7] },
};

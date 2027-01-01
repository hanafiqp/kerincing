import { solid, gloss } from "./kit.js";
const C = { base: "#FF9F1C", shade: "#D97C06", light: "#FFE3B8", slice: "#FF5D8F", sliceShade: "#D63B6D" };
// A pie with its top-right quarter as a loose slice that pops out and settles back.
const CX = 21, CY = 26, R = 16.5;
const PIE = `M${CX} ${CY} V${CY - R} A${R} ${R} 0 1 0 ${CX + R} ${CY} Z`;
const SLICE = `M${CX} ${CY} V${CY - R} A${R} ${R} 0 0 1 ${CX + R} ${CY} Z`;
export default {
  name: "pie-chart", label: "Pie chart", group: "Payments", story: "A slice pops out, then slots back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PIE, C, 1.6)}
  <path class="dt" d="M${CX} ${CY} L9.4 37.6" fill="none" stroke="${C.light}" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
  ${gloss(10, 18, 5)}
  <g data-part="slice">${solid(SLICE, { base: C.slice, shade: C.sliceShade }, 1.6)}</g>
</svg>`,
  glyph: `
  <path d="${PIE}"/>
  <g data-part="slice"><path class="gap" d="${SLICE}"/><path d="${SLICE}"/></g>`,
  line: `
  <path class="s" d="${PIE}"/><path class="dt" d="M${CX} ${CY} L10 37"/>
  <g data-part="slice"><path class="s lt" d="${SLICE}"/></g>`,
  parts: { slice: null },
  glass: { top: ["slice"] },
  motion: [{ verb: "slide", part: "slice", by: [3.5, -3.5], hold: 520, material: "switch" }],
  pen: { 0: [80, 7.4] },
};

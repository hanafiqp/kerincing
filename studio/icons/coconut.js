import { solid } from "./kit.js";
const C = { base: "#B97A45", shade: "#8F5627", light: "#FFF3DF", flesh: "#FFF3DF" };
// A round coconut with a jagged crack down the middle; it cracks open into two halves and closes again.
// The white flesh shows as a thin band along the crack.
const CRACK = "L22 35 L26 29 L22 23 L26 17 L22 12";
const HALF_L = `M24 7 A18 18 0 0 0 25 43 ${CRACK} Z`;
const HALF_R = `M24 7 A18 18 0 0 1 25 43 ${CRACK} Z`;
const BAND = "M24 7 L22 12 L26 17 L22 23 L26 29 L22 35 L25 43 L23 42.8 L20 35 L24 29 L20 23 L24 17 L20 12 L22.2 7.1 Z";
// The three "eyes" sit together near one end, as on a real husked coconut.
const EYES = [[13.5, 18], [18.5, 13], [29.5, 12.5]];
export default {
  name: "coconut", label: "Coconut", group: "Fruits & vegetables", story: "Coconut cracks open into halves", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="nut">
    <g data-part="left">${solid(HALF_L, C, 1.6)}<path d="${BAND}" fill="${C.flesh}"/>
      <circle cx="${EYES[0][0]}" cy="${EYES[0][1]}" r="1.8" fill="${C.shade}"/><circle cx="${EYES[1][0]}" cy="${EYES[1][1]}" r="1.8" fill="${C.shade}"/>
      <path class="dt" d="M10 26 Q12 31 15 34 M13 21 Q14 25 16 27" fill="none" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/></g>
    <g data-part="right">${solid(HALF_R, C, 1.6)}<circle cx="${EYES[2][0]}" cy="${EYES[2][1]}" r="1.8" fill="${C.shade}"/>
      <path class="dt" d="M38 26 Q36 31 33 34" fill="none" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/>
      <path class="hl" d="M32 11 A12 12 0 0 1 37 18" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="nut">
    <g data-part="left"><path d="${HALF_L}"/>${EYES.slice(0, 2).map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
    <g data-part="right"><path class="gap" d="${HALF_R}"/><path d="${HALF_R}"/><circle class="ko" cx="${EYES[2][0]}" cy="${EYES[2][1]}" r="1.8"/></g></g>`,
  line: `
  <g data-part="nut">
    <g data-part="left"><path class="s" d="${HALF_L}"/>${EYES.slice(0, 2).map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}"/>`).join("")}</g>
    <g data-part="right"><path class="s" d="${HALF_R}"/><circle class="dot" cx="${EYES[2][0]}" cy="${EYES[2][1]}"/></g></g>`,
  parts: { nut: null, left: "nut", right: "nut" },
  motion: [{ verb: "tear", a: "left", b: "right", whole: "nut", hingeA: [24, 43], hingeB: [24, 43], angleA: -10, angleB: 12, driftB: [2, 0] }],
  pen: { 0: [8.6, 6.9], 3: [15.2, 6.9] },
};

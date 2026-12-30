import { solid, gloss } from "./kit.js";
const C = { base: "#5CC25A", shade: "#3E9A3C", light: "#DDF5D5" };
const BW = { base: "#FFF6E6", shade: "#E3D3BA" }; // bowl
const TOMATO = "#FF5A4E", CUKE = "#B8E986";
// A heap of leaves in a round bowl, with a tomato and a cucumber slice on top. The leaves get tossed.
const BOWL = "M5 26 H43 C43 35 35 42 24 42 C13 42 5 35 5 26 Z";
const LEAVES = "M7 27 C6 22 9 19 13 20 C13 15 17 12 21 14 C23 9.5 30 9.5 31 14 C35 12 39 15 37.5 20 C41 19.5 43 23 41 27 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const TOM = disc(30, 20, 3.2), CUC = disc(17, 21, 3.2);
export default {
  name: "salad", label: "Salad", group: "Food", story: "Leaves get tossed in the bowl", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="leaves">${solid(LEAVES, C, 1)}
    <path class="dt" d="M22 22 Q24 17 26 14.5 M11 25 Q12 23 14 22.5" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${TOM}" fill="${TOMATO}"/><path d="${CUC}" fill="${CUKE}"/>
    <circle class="dt" cx="17" cy="21" r="1.2" fill="${C.shade}"/></g>
  ${solid(BOWL, BW, 1.6)}
  <path class="dt" d="M11 32 H37" stroke="${C.base}" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3 3"/>
  ${gloss(10, 29, 6)}
</svg>`,
  glyph: `
  <g data-part="leaves"><path d="${LEAVES}"/><path class="ko" d="${TOM}"/><path class="ko" d="${CUC}"/></g>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>`,
  line: `
  <g data-part="leaves"><path class="s" d="${LEAVES}"/><path class="s lt" d="${TOM}"/><path class="s lt" d="${CUC}"/></g>
  <path class="s lt" d="${BOWL}"/>`,
  parts: { leaves: null },
  motion: [{ verb: "ring", sfx: "rustle", part: "leaves", pivot: [24, 30], style: "rattle", amp: 6, tone: "none" }],
  pen: { 3: [46.4, 6.7] },
};

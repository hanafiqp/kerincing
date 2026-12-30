import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A5C", shade: "#D9603A", light: "#FFD9C6" };
const R = { base: "#FFF6E6", shade: "#E3D3BA" }; // rice
// Salmon nigiri: a pressed block of rice with a slice of salmon draped over its top.
const RICE = "M13 23 H35 A7.5 7.5 0 0 1 35 38 H13 A7.5 7.5 0 0 1 13 23 Z";
const SALMON = "M9 17 L37 13 A6 6 0 0 1 44 19 V21 A5 5 0 0 1 39 26 H9 A5 5 0 0 1 4 21 A4.5 4.5 0 0 1 9 17 Z";
// Fat lines across the slice.
const STRIPES = ["M17 16.2 Q19.5 20.5 18 25.5", "M28 14.7 Q30.5 19.5 29 25.5"];
export default {
  name: "sushi", label: "Sushi", group: "Food", story: "Salmon slice flops up and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RICE, R, 1.6)}
  <circle class="dt" cx="14" cy="32" r="1.2" fill="${R.shade}"/><circle class="dt" cx="24" cy="34" r="1.2" fill="${R.shade}"/><circle class="dt" cx="33" cy="31.5" r="1.2" fill="${R.shade}"/>
  <g data-part="salmon">${solid(SALMON, C, 1.2)}
    <path d="${STRIPES.join(" ")}" fill="none" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="dt" d="M38.5 14.5 Q41 19 39.5 24" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(8, 19, 5)}</g>
</svg>`,
  glyph: `
  <path d="${RICE}"/>
  <g data-part="salmon"><path class="gap" d="${SALMON}"/><path d="${SALMON}"/>
    <path class="ko dt" d="M16.2 16.4 Q18.6 20.6 17.2 25.3 H18.9 Q20.4 20.4 17.8 16.1 Z"/><path class="ko dt" d="M27.2 14.9 Q29.6 19.6 28.2 25.3 H29.9 Q31.4 19.4 28.8 14.6 Z"/></g>`,
  line: `
  <path class="s lt" d="${RICE}"/>
  <g data-part="salmon"><path class="s" d="${SALMON}"/>
    <path d="${STRIPES.join(" ")}"/></g>`,
  parts: { salmon: null },
  motion: [{ verb: "open", part: "salmon", hinge: [42, 25], angle: -16, hold: 260, material: "soft", flop: 0.4 }],
  pen: { 0: [47, 6.6], 1: [31.4, 6.7] },
};

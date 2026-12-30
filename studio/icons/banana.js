import { solid, gloss } from "./kit.js";
const C = { base: "#FFD23A", shade: "#D9A514", light: "#FFF3C4" };
const FRUIT_C = { base: "#FFF4D6", shade: "#E8D6A6" }, TIP = "#8A5A2B";
// Half-peeled banana: the fruit stands up out of the peel, two peel flaps hang out to the sides.
const FRUIT = "M19 24 V12 C19 7.5 21.5 5 24 5 C26.5 5 29 7.5 29 12 V24 Z";
const BODY = "M16 22 H32 V31 C32 36.5 29 40 26.5 41 V43.5 H21.5 V41 C19 40 16 36.5 16 31 Z";
const FLAP_L = "M17 22 C12.5 22 8 25 5.5 31 C5 32.8 6.8 33.6 8 32.3 C10.5 29.2 13.5 27.4 17 27.5 Z";
const FLAP_R = "M31 22 C35.5 22 40 25 42.5 31 C43 32.8 41.2 33.6 40 32.3 C37.5 29.2 34.5 27.4 31 27.5 Z";
export default {
  name: "banana", label: "Banana", group: "Food", story: "Banana hops, peel flaps wave", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="banana">${solid(FRUIT, FRUIT_C, 1)}
    <g data-part="flapL">${solid(FLAP_L, C, 1)}</g>
    <g data-part="flapR">${solid(FLAP_R, C, 1)}</g>
    ${solid(BODY, C, 1.4)}
    <rect x="21.5" y="41" width="5" height="2.5" rx="1" fill="${TIP}"/>
    <path class="dt" d="M24 25 V37" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(18.5, 25, 3)}</g>
</svg>`,
  glyph: `
  <g data-part="banana"><path d="${FRUIT}"/>
    <g data-part="flapL"><path d="${FLAP_L}"/></g>
    <g data-part="flapR"><path d="${FLAP_R}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko dt" d="M23.2 26 H24.8 V36 H23.2 Z"/></g>`,
  line: `
  <g data-part="banana"><path class="s lt" d="${FRUIT}"/>
    <g data-part="flapL"><path class="s" d="${FLAP_L}"/></g>
    <g data-part="flapR"><path class="s" d="${FLAP_R}"/></g>
    <path class="s" d="${BODY}"/></g>`,
  parts: { banana: null, flapL: "banana", flapR: "banana" },
  motion: [
    { verb: "slide", sfx: "boing", part: "banana", by: [0, -4], hold: 140, material: "none" },
    { verb: "ring", part: "flapL", pivot: [17, 24], style: "swing", amp: 22, cycles: 2, tone: "none", delay: 120 },
    { verb: "ring", part: "flapR", pivot: [31, 24], style: "swing", amp: -22, cycles: 2, tone: "none", delay: 120 },
  ],
  pen: { 0: [25.4, 6.2], 3: [28.4, 6.2] },
};

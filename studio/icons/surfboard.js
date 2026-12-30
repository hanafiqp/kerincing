import { solid } from "./kit.js";
const C = { base: "#FF7A59", shade: "#D9583A", light: "#FFE1D8", water: "#2BB3FF", waterShade: "#138AD1" };
// Surfboard drawn nose-up, then leaned 40 degrees right: pointed nose, round tail,
// a blue racing stripe down the middle. A blue wave line rolls underneath.
const TILT = `transform="rotate(40 24 23)"`;
const BOARD = "M24 4 C29 9 31 17 31 25 C31 33.5 29 39.5 24 42 C19 39.5 17 33.5 17 25 C17 17 19 9 24 4 Z";
const STRIPE = "M24 11 C26.6 17 26.6 31 24 36 C21.4 31 21.4 17 24 11 Z";
const WAVE = "M5 43 C8 40.5 11 40.5 14 43 C17 45.5 20 45.5 23 43 C26 40.5 29 40.5 32 43 C35 45.5 38 45.5 41 43";
export default {
  name: "surfboard", label: "Surfboard", group: "Sports", story: "Board rides and rocks on a rolling wave", color: C.base, accent: C.water,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="wave"><path d="${WAVE}" fill="none" stroke="${C.water}" stroke-width="2.4" stroke-linecap="round"/></g>
  <g data-part="board"><g ${TILT}>
    ${solid(BOARD, C, 1.4)}
    <path d="${STRIPE}" fill="${C.water}"/>
    <path class="hl" d="M20.5 15 C19.8 18 19.5 21 19.5 24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="wave"><path d="M5 42 C8 39.5 11 39.5 14 42 C17 44.5 20 44.5 23 42 C26 39.5 29 39.5 32 42 C35 44.5 38 44.5 41 42 V44 C38 46.5 35 46.5 32 44 C29 41.5 26 41.5 23 44 C20 46.5 17 46.5 14 44 C11 41.5 8 41.5 5 44 Z"/></g>
  <g data-part="board"><g ${TILT}><path class="gap" d="${BOARD}"/><path d="${BOARD}"/><path class="ko" d="${STRIPE}"/></g></g>`,
  line: `
  <g data-part="wave"><path class="liq" d="${WAVE}"/></g>
  <g data-part="board"><g ${TILT}><path class="s" d="${BOARD}"/><path class="s ac" d="${STRIPE}"/></g></g>`,
  parts: { wave: null, board: null },
  motion: [
    { verb: "slide", part: "wave", by: [-4, 0], hold: 500, material: "whoosh" },
    { verb: "ring", sfx: "water", part: "board", pivot: [24, 30], style: "swing", amp: 9, cycles: 2, tone: "none" },
  ],
  pen: { 1: [2, 6.2] },
};

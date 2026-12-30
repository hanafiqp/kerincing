import { solid, gloss } from "./kit.js";
const C = { base: "#E3B26F", shade: "#B8864A", light: "#F7E2C2", carrot: "#FF7A2E", carrotShade: "#D9581A", leaf: "#4CBF6B" };
// Wooden board with a hanging hole; a carrot lies on it in two pieces that split apart.
const BOARD = "M8 13 H34 A4 4 0 0 1 38 17 V22 H41 A4 4 0 0 1 45 26 V28 A4 4 0 0 1 41 32 H38 V37 A4 4 0 0 1 34 41 H8 A4 4 0 0 1 4 37 V17 A4 4 0 0 1 8 13 Z";
const TIP = "M7.2 26 L18.5 24.15 V29.85 L7.2 28 A1 1 0 0 1 7.2 26 Z";
const ROOT = "M21.5 23.7 L31 22 A5 5 0 0 1 31 32 L21.5 30.3 Z";
const LEAF = "M33.5 23.8 C29.8 21 29.6 16.2 32.4 13.8 C35 14.8 36.6 17.2 36.6 19.6 C38 16.8 40.8 15.4 43.6 16 C43.4 19.6 40.6 22.8 36.2 24.4 Z";
const K = { base: C.carrot, shade: C.carrotShade };
export default {
  name: "cutting-board", label: "Cutting board", group: "Kitchen", story: "Carrot on the board splits in two", color: C.base, accent: C.carrot,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C, 1.8)}
  <circle cx="41.5" cy="27" r="1.8" fill="${C.shade}"/>
  <path class="dt" d="M8 17.5 H33.5 M8 36.5 H33.5" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="carrotA">${solid(TIP, K, 1)}</g>
  <g data-part="carrotB"><path d="${LEAF}" fill="${C.leaf}"/>${solid(ROOT, K, 1)}
    <rect class="dt" x="25" y="25.4" width="3" height="1.4" rx=".7" fill="${C.carrotShade}"/>${gloss(23, 24.6, 6)}</g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><circle class="ko" cx="41.5" cy="27" r="1.9"/>
  <g data-part="carrotA"><path class="gap" d="${TIP}"/><path d="${TIP}"/></g>
  <g data-part="carrotB"><path class="gap" d="${LEAF}"/><path d="${LEAF}"/><path class="gap" d="${ROOT}"/><path d="${ROOT}"/></g>`,
  line: `
  <path class="s" d="${BOARD}"/><circle class="dot" cx="41.5" cy="27" r="1.6"/>
  <g data-part="carrotA"><path class="s ac" d="${TIP}"/></g>
  <g data-part="carrotB"><path class="s lt" d="${LEAF}"/><path class="s ac" d="${ROOT}"/></g>`,
  parts: { carrotA: null, carrotB: null },
  motion: [{ verb: "tear", sfx: "chop", a: "carrotA", b: "carrotB", hingeA: [7, 27], hingeB: [36, 27], angleA: 10, angleB: 14, driftB: [3.5, 0] }],
  pen: { 0: [9.2, 7.4] },
};

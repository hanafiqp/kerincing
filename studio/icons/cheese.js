import { solid, gloss } from "./kit.js";
const C = { base: "#FFC83D", shade: "#D99A12", light: "#FFEBA8" };
// Cheese wedge seen from the side: a sloped top face over a front face with holes.
// The thin end is a cut slice that tips off and falls back.
const FRONT = "M14 20 H40 A2 2 0 0 1 42 22 V36 A2 2 0 0 1 40 38 H14 Z";
const TOP = "M14 17.5 L39.8 9.6 A1.7 1.7 0 0 1 42 11.2 V20 H14 Z";
const SLICE = "M6 20 L13 17.9 V38 H8 A2 2 0 0 1 6 36 Z";
const SLICE_TOP = "M6 20 L13 17.9 V20 Z";
const HOLES = [[24, 27.5, 3.2], [34, 32, 2.4]];
// Line layer: front and top as one outline with the top drawn over it in cream.
const BODY_L = "M14 17.5 L39.8 9.6 A1.7 1.7 0 0 1 42 11.2 V36 A2 2 0 0 1 40 38 H14 Z";
export default {
  name: "cheese", label: "Cheese", group: "Food", story: "A slice tips off, squeak!", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRONT, C, 1.4)}
  <path d="${TOP}" fill="${C.light}"/>
  ${HOLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.shade}"/>`).join("")}
  <circle class="dt" cx="37.5" cy="23.5" r="1.4" fill="${C.shade}"/><circle class="dt" cx="18" cy="34" r="1.2" fill="${C.shade}"/>
  <g data-part="slice">${solid(SLICE, C, 1.4)}<path d="${SLICE_TOP}" fill="${C.light}"/>
    <circle class="dt" cx="9.5" cy="29" r="1.3" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <path d="${FRONT}"/><path d="${TOP}"/>
  <path class="ko" d="M14 19.2 H42 V20.8 H14 Z"/>
  ${HOLES.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}
  <g data-part="slice"><path class="gap" d="${SLICE}"/><path d="${SLICE}"/></g>`,
  line: `
  <path class="s" d="${BODY_L}"/>
  <path class="s lt" d="${TOP}"/>
  ${HOLES.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}
  <g data-part="slice"><path class="s" d="${SLICE}"/></g>`,
  parts: { slice: null },
  motion: [{ verb: "open", sfx: "squeak", part: "slice", hinge: [6, 38], angle: -16, lift: [-1, 0], hold: 380, material: "soft" }],
  pen: { 0: [45.8, 7.2] },
};

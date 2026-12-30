import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A4E", shade: "#D63A30", light: "#FFE0DC" };
// One big square with soft corners.
const SQUARE = "M14 7 H34 A7 7 0 0 1 41 14 V34 A7 7 0 0 1 34 41 H14 A7 7 0 0 1 7 34 V14 A7 7 0 0 1 14 7 Z";
export default {
  name: "stop", label: "Stop", group: "Media controls", story: "Square thuds and shrinks to a halt", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="square">${solid(SQUARE, C, 1.8)}${gloss(13, 10, 14)}</g>
</svg>`,
  glyph: `
  <g data-part="square"><path d="${SQUARE}"/></g>`,
  line: `
  <g data-part="square"><path class="s" d="${SQUARE}"/></g>`,
  parts: { square: null },
  motion: [{ verb: "pop", sfx: "halt", part: "square", scale: 0.82, origin: "50% 100%", tone: "beat" }],
  pen: { 0: [32.6, 7.4] },
};

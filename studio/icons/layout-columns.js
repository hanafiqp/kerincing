import { solid } from "./kit.js";
// Layout family: one 38 x 34 page (x 5..43, y 7..41) cut into equal parts; only the page corners are round.
const C = { base: "#FF5D7E", shade: "#c24760" };
const A = { base: "#FFD166", shade: "#cca752" };
const ONE = "M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const TWO = "M17.67 7 H30.33 V41 H17.67 V7 Z";
const THREE = "M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z";
const ONE_G = "M10 7 H14.67 A1 1 0 0 1 15.67 8 V40 A1 1 0 0 1 14.67 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const TWO_G = "M19.67 7 H28.33 A1 1 0 0 1 29.33 8 V40 A1 1 0 0 1 28.33 41 H19.67 A1 1 0 0 1 18.67 40 V8 A1 1 0 0 1 19.67 7 Z";
const THREE_G = "M33.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H33.33 A1 1 0 0 1 32.33 40 V8 A1 1 0 0 1 33.33 7 Z";
export default {
  name: "layout-columns", label: "Columns", group: "Layout", story: "Middle column widens, then all even out", color: C.base, accent: "#FFD166",
  body: "ui", size: 1.1, glass: { back: ["two"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="one">${solid(ONE, C, 1.4)}</g>
  <g data-part="three">${solid(THREE, C, 1.4)}</g>
  <g data-part="two">${solid(TWO, A, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="one"><path d="${ONE_G}"/></g>
  <g data-part="three"><path d="${THREE_G}"/></g>
  <g data-part="two"><path class="t2" d="${TWO_G}"/></g>`,
  line: `
  <g data-part="one"><path class="s" d="${ONE}"/></g>
  <g data-part="three"><path class="s" d="${THREE}"/></g>
  <g data-part="two"><path class="s ac" d="${TWO}"/></g>`,
  parts: { one: null, three: null, two: null },
  motion: [
    { verb: "open", part: "two", hinge: [24, 24], mode: "fold", axis: "x", fold: 1.7, hold: 240, sfx: "rows" },
    { verb: "open", part: "one", hinge: [5, 24], mode: "fold", axis: "x", fold: 0.65, hold: 240, sfx: "none" },
    { verb: "open", part: "three", hinge: [43, 24], mode: "fold", axis: "x", fold: 0.65, hold: 240, sfx: "none" },
  ],
  pen: { 0: [72.8, 6.5], 1: [17, 6.5] },
};

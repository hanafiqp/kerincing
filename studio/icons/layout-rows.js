import { solid } from "./kit.js";
// Layout family: one 38 x 34 page (x 5..43, y 7..41) cut into equal parts; only the page corners are round.
const C = { base: "#1FB6E8", shade: "#188ab0" };
const A = { base: "#FF8FB1", shade: "#cc728e" };
const ONE = "M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z";
const TWO = "M5 18.33 H43 V29.67 H5 V18.33 Z";
const THREE = "M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z";
const ONE_G = "M10 7 H38 A5 5 0 0 1 43 12 V15.33 A1 1 0 0 1 42 16.33 H6 A1 1 0 0 1 5 15.33 V12 A5 5 0 0 1 10 7 Z";
const TWO_G = "M6 19.33 H42 A1 1 0 0 1 43 20.33 V27.67 A1 1 0 0 1 42 28.67 H6 A1 1 0 0 1 5 27.67 V20.33 A1 1 0 0 1 6 19.33 Z";
const THREE_G = "M6 31.67 H42 A1 1 0 0 1 43 32.67 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V32.67 A1 1 0 0 1 6 31.67 Z";
export default {
  name: "layout-rows", label: "Rows", group: "Layout", story: "Top row grows and pushes the others down", color: C.base, accent: "#FF8FB1",
  body: "ui", size: 0.65, glass: { back: ["two"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="three">${solid(THREE, C, 1.4)}</g>
  <g data-part="two">${solid(TWO, A, 1.4)}</g>
  <g data-part="one">${solid(ONE, C, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="three"><path d="${THREE_G}"/></g>
  <g data-part="two"><path class="t2" d="${TWO_G}"/></g>
  <g data-part="one"><path d="${ONE_G}"/></g>`,
  line: `
  <g data-part="three"><path class="s" d="${THREE}"/></g>
  <g data-part="two"><path class="s ac" d="${TWO}"/></g>
  <g data-part="one"><path class="s" d="${ONE}"/></g>`,
  parts: { three: null, two: null, one: null },
  motion: [
    { verb: "open", part: "one", hinge: [24, 7], mode: "fold", axis: "y", fold: 1.6, hold: 240, sfx: "rows" },
    { verb: "open", part: "two", hinge: [24, 24], angle: 0, lift: [0, 6.6], hold: 240, sfx: "none" },
    { verb: "open", part: "three", hinge: [24, 41], mode: "fold", axis: "y", fold: 0.42, hold: 240, sfx: "none" },
  ],
  pen: { 0: [53.6, 6.7], 2: [19.4, 6.7] },
};

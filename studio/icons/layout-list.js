import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#FF8A3D", shade: "#c2692e" };
const A = { base: "#22C1A6", shade: "#1b9a85" };
const PIC1 = "M7.5 7 H11.5 A2.5 2.5 0 0 1 14 9.5 V12.5 A2.5 2.5 0 0 1 11.5 15 H7.5 A2.5 2.5 0 0 1 5 12.5 V9.5 A2.5 2.5 0 0 1 7.5 7 Z";
const ROW1 = "M21.5 7 H40.5 A2.5 2.5 0 0 1 43 9.5 V12.5 A2.5 2.5 0 0 1 40.5 15 H21.5 A2.5 2.5 0 0 1 19 12.5 V9.5 A2.5 2.5 0 0 1 21.5 7 Z";
const PIC2 = "M7.5 20 H11.5 A2.5 2.5 0 0 1 14 22.5 V25.5 A2.5 2.5 0 0 1 11.5 28 H7.5 A2.5 2.5 0 0 1 5 25.5 V22.5 A2.5 2.5 0 0 1 7.5 20 Z";
const ROW2 = "M21.5 20 H40.5 A2.5 2.5 0 0 1 43 22.5 V25.5 A2.5 2.5 0 0 1 40.5 28 H21.5 A2.5 2.5 0 0 1 19 25.5 V22.5 A2.5 2.5 0 0 1 21.5 20 Z";
const PIC3 = "M7.5 33 H11.5 A2.5 2.5 0 0 1 14 35.5 V38.5 A2.5 2.5 0 0 1 11.5 41 H7.5 A2.5 2.5 0 0 1 5 38.5 V35.5 A2.5 2.5 0 0 1 7.5 33 Z";
const ROW3 = "M21.5 33 H40.5 A2.5 2.5 0 0 1 43 35.5 V38.5 A2.5 2.5 0 0 1 40.5 41 H21.5 A2.5 2.5 0 0 1 19 38.5 V35.5 A2.5 2.5 0 0 1 21.5 33 Z";
export default {
  name: "layout-list", label: "List layout", group: "Layout", story: "Rows shoot out from their thumbnails", color: C.base, accent: "#22C1A6",
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PIC1, A, 1.4)}
  <g data-part="row1">${solid(ROW1, C, 1.4)}</g>
  ${solid(PIC2, A, 1.4)}
  <g data-part="row2">${solid(ROW2, C, 1.4)}</g>
  ${solid(PIC3, A, 1.4)}
  <g data-part="row3">${solid(ROW3, C, 1.4)}</g>
</svg>`,
  glyph: `
  <path class="t2" d="${PIC1}"/>
  <g data-part="row1"><path d="${ROW1}"/></g>
  <path class="t2" d="${PIC2}"/>
  <g data-part="row2"><path d="${ROW2}"/></g>
  <path class="t2" d="${PIC3}"/>
  <g data-part="row3"><path d="${ROW3}"/></g>`,
  line: `
  <path class="s ac" d="${PIC1}"/>
  <g data-part="row1"><path class="s" d="${ROW1}"/></g>
  <path class="s ac" d="${PIC2}"/>
  <g data-part="row2"><path class="s" d="${ROW2}"/></g>
  <path class="s ac" d="${PIC3}"/>
  <g data-part="row3"><path class="s" d="${ROW3}"/></g>`,
  parts: { row1: null, row2: null, row3: null },
  motion: [
    { verb: "open", part: "row1", hinge: [19, 11], mode: "fold", axis: "x", fold: 0.3, hold: 60, sfx: "rows" },
    { verb: "open", part: "row2", hinge: [19, 24], mode: "fold", axis: "x", fold: 0.3, hold: 60, delay: 110, sfx: "none" },
    { verb: "open", part: "row3", hinge: [19, 37], mode: "fold", axis: "x", fold: 0.3, hold: 60, delay: 220, sfx: "none" },
  ],
  pen: { 1: [11.6, 5.6], 3: [11.6, 5.6] },
};

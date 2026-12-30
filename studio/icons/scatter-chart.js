import { solid, gloss } from "./kit.js";
const C = { base: "#2DBE6C", shade: "#1C9452", light: "#E0F8EA", dot: "#FFD23F" };
// Same board as bar-chart, with two axes and four points of different sizes, climbing to the right.
const BOARD = "M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z";
const AXES = "M12.5 12.5 V35 H36";
const AXES_FAT = "M12.5 11 A1.5 1.5 0 0 1 14 12.5 V33.5 H36 A1.5 1.5 0 0 1 36 36.5 H12.5 A1.5 1.5 0 0 1 11 35 V12.5 A1.5 1.5 0 0 1 12.5 11 Z";
const DOTS = [["p1", 19.2, 27.8, 2.6], ["p2", 23, 18.4, 3.2], ["p3", 29.6, 25.8, 2.6], ["p4", 34, 15.4, 3.6]];
const dots = (attrs) => DOTS.map(([n, x, y, r]) => `<circle data-part="${n}" ${attrs} cx="${x}" cy="${y}" r="${r}"/>`).join("");
export default {
  name: "scatter-chart", label: "Scatter chart", group: "Charts", story: "Points pop in, left to right", color: C.base, accent: C.dot,
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(15, 9.2, 8)}
  <path d="${AXES_FAT}" fill="${C.light}"/>${dots(`fill="${C.dot}"`)}
</svg>`,
  glyph: `
  <path d="${BOARD}"/><path class="ko" d="${AXES_FAT}"/>${dots(`class="ko"`)}`,
  line: `
  <path class="s" d="${BOARD}"/><path d="${AXES}"/>${dots(`class="s ac"`)}`,
  parts: { p1: null, p2: null, p3: null, p4: null },
  motion: DOTS.map(([n], i) => ({ verb: "pop", part: n, scale: 1.55, delay: i * 120, tone: "none", sfx: i ? "none" : "dots" })),
  pen: { 0: [35.6, 7.4] },
};

import { solid, gloss } from "./kit.js";
const C = { base: "#1FAAF0", shade: "#0F82BE", light: "#D9F1FF", area: "#FFC83D" };
// Same board as bar-chart and axes as scatter-chart; a jagged area stands on the lower axis.
const BOARD = "M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z";
const AXES = "M12 12 V35.5 H37";
const AXES_FAT = "M12 10.5 A1.5 1.5 0 0 1 13.5 12 V34 H37 A1.5 1.5 0 0 1 37 37 H12 A1.5 1.5 0 0 1 10.5 35.5 V12 A1.5 1.5 0 0 1 12 10.5 Z";
const AREA = "M16.8 24.6 L20.5 18.2 A1.4 1.4 0 0 1 22.8 18.1 L25.6 21.9 A1.2 1.2 0 0 0 27.6 21.8 L34.6 11.6 A1.3 1.3 0 0 1 37 12.3 V29.4 A1.6 1.6 0 0 1 35.4 31 H18 A1.6 1.6 0 0 1 16.4 29.4 V26 A2.8 2.8 0 0 1 16.8 24.6 Z";
export default {
  name: "area-chart", label: "Area chart", group: "Charts", story: "The hills sink, then rise again", color: C.base, accent: C.area,
  body: "ui", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(16, 9.2, 8)}
  <path d="${AXES_FAT}" fill="${C.light}"/><path data-part="area" d="${AREA}" fill="${C.area}"/>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><path class="ko" d="${AXES_FAT}"/><path data-part="area" class="ko" d="${AREA}"/>`,
  line: `
  <path class="s" d="${BOARD}"/><path d="${AXES}"/><path data-part="area" class="s ac" d="${AREA}"/>`,
  parts: { area: null },
  motion: [{ verb: "open", part: "area", hinge: [26.7, 31], mode: "fold", fold: 0.22, hold: 160, sfx: "write", sfxAt: 300 }],
  pen: { 0: [35.6, 7.4] },
};

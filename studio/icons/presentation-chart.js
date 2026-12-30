import { solid } from "./kit.js";
const C = { base: "#0FA7A0", shade: "#0A7A75", paper: "#F3FBFA", paperShade: "#CFE5E3", bar: "#FF8A3D" };
// A board on an easel: rail on top, two legs, three bars on the sheet.
const RAIL = "M6.5 4 H41.5 A2.5 2.5 0 0 1 44 6.5 V8 A2.5 2.5 0 0 1 41.5 10.5 H6.5 A2.5 2.5 0 0 1 4 8 V6.5 A2.5 2.5 0 0 1 6.5 4 Z";
const SHEET = "M7 9 H41 V31.5 A3 3 0 0 1 38 34.5 H10 A3 3 0 0 1 7 31.5 Z";
const LEGS = "M19.5 34 L14.5 44 M28.5 34 L33.5 44";
const LEGS_FAT = "M18 32.5 H22 L16.2 44 A1.8 1.8 0 0 1 13 42.4 Z M30 32.5 H26 L31.8 44 A1.8 1.8 0 0 0 35 42.4 Z";
const BARS = [["bar1", 13, 22], ["bar2", 21, 18.5], ["bar3", 29, 14.5]];
const bars = (attrs) => BARS.map(([n, x, y]) => `<rect data-part="${n}" ${attrs} x="${x}" y="${y}" width="6" height="${30 - y}" rx="1.6"/>`).join("");
export default {
  name: "presentation-chart", label: "Presentation", group: "Charts", story: "Bars grow on the easel, one by one", color: C.base, accent: C.bar,
  body: "wood", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS_FAT}" fill="${C.shade}"/>
  ${solid(SHEET, { base: C.paper, shade: C.paperShade }, 1.4)}${bars(`fill="${C.bar}"`)}
  ${solid(RAIL, C, 1.4)}
</svg>`,
  glyph: `
  <path d="${LEGS_FAT}"/><path class="gap" d="${SHEET}"/><path d="${SHEET}"/>${bars(`class="ko"`)}
  <path class="gap" d="${RAIL}"/><path d="${RAIL}"/>`,
  line: `
  <path d="${LEGS}"/><path class="s lt" d="${SHEET}"/>${bars(`class="s ac"`)}
  <path class="s" d="${RAIL}"/>`,
  parts: { bar1: null, bar2: null, bar3: null },
  motion: BARS.map(([n, x], i) => ({ verb: "open", part: n, hinge: [x + 3, 30], mode: "fold", fold: 0.3, hold: 60, delay: i * 170, sfx: i ? "none" : "count" })),
  pen: { 1: [39.8, 7.4], 2: "M16 23.3 L16 28.7", 3: "M24 19.8 L24 28.7", 4: "M32 15.8 L32 28.7", 5: "M42.7 7.25 L5.3 7.25" },
};

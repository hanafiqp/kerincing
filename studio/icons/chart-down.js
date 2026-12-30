import { solid } from "./kit.js";
const C = { base: "#F4525E", shade: "#C93340", arrow: "#FFC83D", arrowShade: "#DB9E0F" };
// Three fat bars on one floor with an arrow over their tops. chart-up and chart-down mirror each other.
const FLOOR = 44, TOPS = [22, 27, 32];
const bars = (fn) => TOPS.map((y, i) => `<g data-part="bar${i + 1}">${fn(`x="${4.5 + i * 14}" y="${y}" width="11" height="${FLOOR - y}" rx="2.6"`)}</g>`).join("");
const ARROW = "M4.77 3.96 Q5.66 2.17 7.45 3.07 L31.11 14.90 Q31.82 15.26 32.18 14.54 L33.08 12.75 Q33.79 11.32 34.61 12.69 L39.68 21.13 Q40.50 22.50 38.91 22.66 L29.12 23.68 Q27.53 23.84 28.25 22.41 L29.14 20.62 Q29.50 19.91 28.78 19.55 L5.13 7.72 Q3.34 6.83 4.23 5.04 Z";
export default {
  name: "chart-down", label: "Chart going down", group: "Charts", story: "Bars shrink, the arrow slides down", color: C.base, accent: C.arrow,
  body: "ui", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${bars((r) => `<g class="sh" transform="translate(0 1.4)"><rect ${r} fill="${C.shade}"/></g><rect ${r} fill="${C.base}"/>`)}
  <g data-part="arrow">${solid(ARROW, { base: C.arrow, shade: C.arrowShade }, 1.4)}</g>
</svg>`,
  glyph: `
  ${bars((r) => `<rect ${r}/>`)}
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  ${bars((r) => `<rect class="s" ${r}/>`)}
  <g data-part="arrow"><path class="s ac" d="${ARROW}"/></g>`,
  parts: { bar1: null, bar2: null, bar3: null, arrow: null },
  glass: { front: ["bar1", "bar2", "bar3"], back: ["arrow"] },
  motion: [
    ...TOPS.map((y, i) => ({ verb: "open", part: `bar${i + 1}`, hinge: [10 + i * 14, FLOOR], mode: "fold", fold: 0.45, hold: 40, delay: i * 90, sfx: "none" })),
    { verb: "slide", part: "arrow", by: [-4, -2], hold: 60, material: "none", delay: 180, sfx: "fall" },
  ],
  pen: { 0: [1.4, 6.2], 1: [1.4, 6.2], 3: "M5.66 5.08 L38.55 21.53 M28.88 23.46 L38.55 21.53 L34.3 12.63" },
};

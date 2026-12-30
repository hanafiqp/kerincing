import { solid } from "./kit.js";
const C = { base: "#22C072", shade: "#159455", arrow: "#FFC83D", arrowShade: "#DB9E0F" };
// Three fat bars on one floor with an arrow over their tops. chart-up and chart-down mirror each other.
const FLOOR = 44, TOPS = [32, 27, 22];
const bars = (fn) => TOPS.map((y, i) => `<g data-part="bar${i + 1}">${fn(`x="${4.5 + i * 14}" y="${y}" width="11" height="${FLOOR - y}" rx="2.6"`)}</g>`).join("");
const ARROW = "M4.23 21.96 Q3.34 20.17 5.13 19.28 L28.78 7.45 Q29.50 7.09 29.14 6.38 L28.25 4.59 Q27.53 3.16 29.12 3.32 L38.91 4.34 Q40.50 4.50 39.68 5.87 L34.61 14.31 Q33.79 15.68 33.08 14.25 L32.18 12.46 Q31.82 11.74 31.11 12.10 L7.45 23.93 Q5.66 24.83 4.77 23.04 Z";
export default {
  name: "chart-up", label: "Chart going up", group: "Charts", story: "Bars grow, the arrow climbs", color: C.base, accent: C.arrow,
  body: "ui", size: 1,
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
    { verb: "slide", part: "arrow", by: [-4, 2], hold: 60, material: "none", delay: 180, sfx: "rise" },
  ],
  pen: { 1: [0.8, 5.6], 2: [11.6, 5.6], 3: "M38.55 5.47 L5.66 21.92 M34.3 14.37 L38.55 5.47 L28.88 3.54" },
};

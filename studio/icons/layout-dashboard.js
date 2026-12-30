import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#FFB020", shade: "#c28618" };
const A = { base: "#4C7DFF", shade: "#3d64cc" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const CHART = "M8.5 7 H24.5 A3.5 3.5 0 0 1 28 10.5 V23.5 A3.5 3.5 0 0 1 24.5 27 H8.5 A3.5 3.5 0 0 1 5 23.5 V10.5 A3.5 3.5 0 0 1 8.5 7 Z";
const SIDE = "M36.5 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V23.5 A3.5 3.5 0 0 1 39.5 27 H36.5 A3.5 3.5 0 0 1 33 23.5 V10.5 A3.5 3.5 0 0 1 36.5 7 Z";
const WIDE = "M8.5 32 H39.5 A3.5 3.5 0 0 1 43 35.5 V37.5 A3.5 3.5 0 0 1 39.5 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V35.5 A3.5 3.5 0 0 1 8.5 32 Z";
const BAR1 = "M11 22 L11 17.5";
const BAR1_F = "M9.3 22 L9.3 17.5 A1.7 1.7 0 0 1 12.7 17.5 L12.7 22 A1.7 1.7 0 0 1 9.3 22 Z";
const BAR2 = "M16.5 22 L16.5 12";
const BAR2_F = "M14.8 22 L14.8 12 A1.7 1.7 0 0 1 18.2 12 L18.2 22 A1.7 1.7 0 0 1 14.8 22 Z";
const BAR3 = "M22 22 L22 15";
const BAR3_F = "M20.3 22 L20.3 15 A1.7 1.7 0 0 1 23.7 15 L23.7 22 A1.7 1.7 0 0 1 20.3 22 Z";
export default {
  name: "layout-dashboard", label: "Dashboard", group: "Layout", story: "Chart bars grow on the big tile", color: C.base, accent: "#4C7DFF",
  body: "ui", size: 0.9, glass: { back: ["side"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CHART, C, 1.4)}
  <g data-part="bar1"><path d="${BAR1}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="bar2"><path d="${BAR2}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="bar3"><path d="${BAR3}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="side">${solid(SIDE, A, 1.4)}</g>
  <g data-part="wide">${solid(WIDE, P, 1.4)}</g>
</svg>`,
  glyph: `
  <path d="${CHART}"/>
  <g data-part="bar1"><path class="ko" d="${BAR1_F}"/></g>
  <g data-part="bar2"><path class="ko" d="${BAR2_F}"/></g>
  <g data-part="bar3"><path class="ko" d="${BAR3_F}"/></g>
  <g data-part="side"><path class="t2" d="${SIDE}"/></g>
  <g data-part="wide"><path d="${WIDE}"/></g>`,
  line: `
  <path class="s" d="${CHART}"/>
  <g data-part="bar1"><path d="${BAR1}"/></g>
  <g data-part="bar2"><path d="${BAR2}"/></g>
  <g data-part="bar3"><path d="${BAR3}"/></g>
  <g data-part="side"><path class="s ac" d="${SIDE}"/></g>
  <g data-part="wide"><path class="s lt" d="${WIDE}"/></g>`,
  parts: { bar1: null, bar2: null, bar3: null, side: null, wide: null },
  motion: [
    { verb: "open", part: "bar1", hinge: [11, 23.5], mode: "fold", axis: "y", fold: 0.2, hold: 60, sfx: "dots" },
    { verb: "open", part: "bar2", hinge: [16.5, 23.5], mode: "fold", axis: "y", fold: 0.2, hold: 60, delay: 110, sfx: "none" },
    { verb: "open", part: "bar3", hinge: [22, 23.5], mode: "fold", axis: "y", fold: 0.2, hold: 60, delay: 220, sfx: "none" },
    { verb: "pop", part: "side", scale: 1.12, delay: 520, tone: "none" },
  ],
  pen: { 0: [23, 6.2], 5: [23, 6.4] },
};

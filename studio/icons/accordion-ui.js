import { solid } from "./kit.js";
// Layout family: a 38 x 34 stack; the first section is open, the second closed.
const C = { base: "#6CC24A", shade: "#529338" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const HEAD = "M8.5 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V15.6 H5 V10.5 A3.5 3.5 0 0 1 8.5 7 Z";
const PANEL = "M5 15.6 H43 V24.5 A3.5 3.5 0 0 1 39.5 28 H8.5 A3.5 3.5 0 0 1 5 24.5 V15.6 Z";
const PANEL_RING = "M5 15.6 H43 V24.5 A3.5 3.5 0 0 1 39.5 28 H8.5 A3.5 3.5 0 0 1 5 24.5 V15.6 Z M9 15.6 H39 A1 1 0 0 1 40 16.6 V24 A1 1 0 0 1 39 25 H9 A1 1 0 0 1 8 24 V16.6 A1 1 0 0 1 9 15.6 Z";
const SECOND = "M8.5 32.5 H39.5 A3.5 3.5 0 0 1 43 36 V37.5 A3.5 3.5 0 0 1 39.5 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V36 A3.5 3.5 0 0 1 8.5 32.5 Z";
const UP = "M33 12.8 L36 9.8 L39 12.8";
const UP_F = "M32.01 11.81 L35.01 8.81 A1.4 1.4 0 0 1 36.99 10.79 L33.99 13.79 A1.4 1.4 0 0 1 32.01 11.81 Z M36.99 8.81 L39.99 11.81 A1.4 1.4 0 0 1 38.01 13.79 L35.01 10.79 A1.4 1.4 0 0 1 36.99 8.81 Z";
const DOWN = "M33 35.3 L36 38.3 L39 35.3";
const DOWN_F = "M33.99 34.31 L36.99 37.31 A1.4 1.4 0 0 1 35.01 39.29 L32.01 36.29 A1.4 1.4 0 0 1 33.99 34.31 Z M35.01 37.31 L38.01 34.31 A1.4 1.4 0 0 1 39.99 36.29 L36.99 39.29 A1.4 1.4 0 0 1 35.01 37.31 Z";
const L1 = "M11 11.3 L22 11.3";
const L1_F = "M11 9.9 L22 9.9 A1.4 1.4 0 0 1 22 12.7 L11 12.7 A1.4 1.4 0 0 1 11 9.9 Z";
const L2 = "M11 36.8 L22 36.8";
const L2_F = "M11 35.4 L22 35.4 A1.4 1.4 0 0 1 22 38.2 L11 38.2 A1.4 1.4 0 0 1 11 35.4 Z";
const TXT = "M12 22 L32 22";
const TXT_F = "M12 20.5 L32 20.5 A1.5 1.5 0 0 1 32 23.5 L12 23.5 A1.5 1.5 0 0 1 12 20.5 Z";
export default {
  name: "accordion-ui", label: "Accordion panel", group: "Layout", story: "Section folds shut, then drops open", color: C.base,
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="panel">${solid(PANEL, P, 1.4)}<path d="${TXT}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${solid(HEAD, C, 1.4)}
  <path class="dt" d="${L1}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <g data-part="arrow"><path d="${UP}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="second">${solid(SECOND, C, 1.4)}<path class="dt" d="${L2}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${DOWN}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="panel"><path fill-rule="evenodd" d="${PANEL_RING}"/><path d="${TXT_F}"/></g>
  <path d="${HEAD}"/>
  <path class="ko dt" d="${L1_F}"/>
  <g data-part="arrow"><path class="ko" d="${UP_F}"/></g>
  <g data-part="second"><path d="${SECOND}"/><path class="ko dt" d="${L2_F}"/><path class="ko" d="${DOWN_F}"/></g>`,
  line: `
  <g data-part="panel"><path class="s lt" d="${PANEL}"/><path d="${TXT}"/></g>
  <path class="s" d="${HEAD}"/>
  <path class="dt" d="${L1}"/>
  <g data-part="arrow"><path d="${UP}"/></g>
  <g data-part="second"><path class="s" d="${SECOND}"/><path class="dt" d="${L2}"/><path d="${DOWN}"/></g>`,
  parts: { panel: null, arrow: null, second: null },
  motion: [
    { verb: "open", part: "panel", hinge: [24, 15.6], mode: "fold", axis: "y", fold: 0, hold: 260, sfx: "stepdown" },
    { verb: "open", part: "second", hinge: [24, 36], angle: 0, lift: [0, -13], hold: 260, sfx: "none" },
    { verb: "open", part: "arrow", hinge: [36, 11.3], angle: 180, hold: 260, sfx: "none" },
  ],
  pen: { 0: [54.2, 6.9], 2: [14.6, 6.5] },
};

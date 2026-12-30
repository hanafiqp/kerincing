import { solid } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0f8c7e" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const BOX = "M10 12 H38 A6 6 0 0 1 44 18 V30 A6 6 0 0 1 38 36 H10 A6 6 0 0 1 4 30 V18 A6 6 0 0 1 10 12 Z";
const BOX_RING = "M10 12 H38 A6 6 0 0 1 44 18 V30 A6 6 0 0 1 38 36 H10 A6 6 0 0 1 4 30 V18 A6 6 0 0 1 10 12 Z M18 15.5 H30 A1.5 1.5 0 0 1 31.5 17 V31 A1.5 1.5 0 0 1 30 32.5 H18 A1.5 1.5 0 0 1 16.5 31 V17 A1.5 1.5 0 0 1 18 15.5 Z";
const CELL = "M16.5 12 H31.5 V36 H16.5 V12 Z";
const MINUS = "M7.8 24 L12.8 24";
const MINUS_F = "M7.8 22.4 L12.8 22.4 A1.6 1.6 0 0 1 12.8 25.6 L7.8 25.6 A1.6 1.6 0 0 1 7.8 22.4 Z";
const PLUS = "M35.2 24 L40.2 24 M37.7 21.5 L37.7 26.5";
const PLUS_F = "M35.2 22.4 L40.2 22.4 A1.6 1.6 0 0 1 40.2 25.6 L35.2 25.6 A1.6 1.6 0 0 1 35.2 22.4 Z M39.3 21.5 L39.3 26.5 A1.6 1.6 0 0 1 36.1 26.5 L36.1 21.5 A1.6 1.6 0 0 1 39.3 21.5 Z";
const ONE = "M21.8 20.8 L24.8 18.8 L24.8 29.2";
const ONE_F = "M20.86 19.39 L23.86 17.39 A1.7 1.7 0 0 1 25.74 20.21 L22.74 22.21 A1.7 1.7 0 0 1 20.86 19.39 Z M26.5 18.8 L26.5 29.2 A1.7 1.7 0 0 1 23.1 29.2 L23.1 18.8 A1.7 1.7 0 0 1 26.5 18.8 Z";
export default {
  name: "number-stepper", label: "Number stepper", group: "Form controls", story: "Plus is pressed and the number jumps", color: C.base,
  body: "ui", size: 0.6, glass: { back: ["digit"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOX, C, 1.4)}
  <path d="${CELL}" fill="${P.base}"/>
  <path d="${MINUS}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <g data-part="plus"><path d="${PLUS}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="digit"><path d="${ONE}" fill="none" stroke="${C.shade}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${BOX_RING}"/>
  <path class="ko" d="${MINUS_F}"/>
  <g data-part="plus"><path class="ko" d="${PLUS_F}"/></g>
  <g data-part="digit"><path d="${ONE_F}"/></g>`,
  line: `
  <path class="s" d="${BOX}"/>
  <path class="s lt" d="${CELL}"/>
  <path d="${MINUS}"/>
  <g data-part="plus"><path d="${PLUS}"/></g>
  <g data-part="digit"><path d="${ONE}"/></g>`,
  parts: { plus: null, digit: null },
  motion: [
    { verb: "pop", part: "plus", scale: 1.5, tone: "none", sfx: "stepup" },
    { verb: "slide", part: "digit", by: [0, -2], hold: 0, material: "switch", delay: 120, sfx: "none" },
  ],
  pen: { 0: [31.4, 7.4] },
};

import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#c2692e" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const BOX = "M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z";
const ONE = "M11.5 14 L36.5 14";
const ONE_F = "M11.5 12.3 L36.5 12.3 A1.7 1.7 0 0 1 36.5 15.7 L11.5 15.7 A1.7 1.7 0 0 1 11.5 12.3 Z";
const TWO = "M11.5 21.5 L32 21.5";
const TWO_F = "M11.5 19.8 L32 19.8 A1.7 1.7 0 0 1 32 23.2 L11.5 23.2 A1.7 1.7 0 0 1 11.5 19.8 Z";
const THREE = "M11.5 29 L22 29";
const THREE_F = "M11.5 27.3 L22 27.3 A1.7 1.7 0 0 1 22 30.7 L11.5 30.7 A1.7 1.7 0 0 1 11.5 27.3 Z";
const GRIP = "M30 37.5 L37.5 30 M36 37.5 L37.5 36";
const GRIP_F = "M29.01 36.51 L36.51 29.01 A1.4 1.4 0 0 1 38.49 30.99 L30.99 38.49 A1.4 1.4 0 0 1 29.01 36.51 Z M35.01 36.51 L36.51 35.01 A1.4 1.4 0 0 1 38.49 36.99 L36.99 38.49 A1.4 1.4 0 0 1 35.01 36.51 Z";
export default {
  name: "text-area", label: "Text area", group: "Form controls", story: "Lines type in, the corner grip tugs", color: C.base,
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOX, C, 1.4)}
  <g data-part="one"><path d="${ONE}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="two"><path d="${TWO}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="three"><path d="${THREE}" fill="none" stroke="${P.base}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="grip"><path d="${GRIP}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path d="${BOX}"/>
  <g data-part="one"><path class="ko" d="${ONE_F}"/></g>
  <g data-part="two"><path class="ko" d="${TWO_F}"/></g>
  <g data-part="three"><path class="ko" d="${THREE_F}"/></g>
  <g data-part="grip"><path class="ko" d="${GRIP_F}"/></g>`,
  line: `
  <path class="s" d="${BOX}"/>
  <g data-part="one"><path d="${ONE}"/></g>
  <g data-part="two"><path d="${TWO}"/></g>
  <g data-part="three"><path d="${THREE}"/></g>
  <g data-part="grip"><path d="${GRIP}"/></g>`,
  parts: { one: null, two: null, three: null, grip: null },
  motion: [
    { verb: "open", part: "one", hinge: [10, 14], mode: "fold", axis: "x", fold: 0, hold: 40, sfx: "typing", sfxAt: 330 },
    { verb: "open", part: "two", hinge: [10, 21.5], mode: "fold", axis: "x", fold: 0, hold: 160, sfx: "none" },
    { verb: "open", part: "three", hinge: [10, 29], mode: "fold", axis: "x", fold: 0, hold: 280, sfx: "none" },
    { verb: "slide", part: "grip", by: [2, 2], hold: 60, material: "none", delay: 640 },
  ],
  pen: { 0: [37.4, 7.4] },
};

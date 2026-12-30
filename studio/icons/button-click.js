import { solid } from "./kit.js";
const C = { base: "#FF5D7E", shade: "#c24760" };
const A = { base: "#FFD166", shade: "#cca752" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const BTN = "M11 8 H37 A7 7 0 0 1 44 15 V21 A7 7 0 0 1 37 28 H11 A7 7 0 0 1 4 21 V15 A7 7 0 0 1 11 8 Z";
const LABEL = "M11 18 L19.5 18";
const LABEL_F = "M11 16.2 L19.5 16.2 A1.8 1.8 0 0 1 19.5 19.8 L11 19.8 A1.8 1.8 0 0 1 11 16.2 Z";
const POINTER = "M25.6 19.62 Q25 17.5 26.91 18.59 L41.59 26.91 Q43.5 28 41.51 28.94 L37.49 30.86 Q35.5 31.8 34.72 33.86 L32.58 39.44 Q31.8 41.5 31.2 39.38 Z";
export default {
  name: "button-click", label: "Button click", group: "Form controls", story: "Pointer comes in and presses the button", color: C.base, accent: "#FFD166",
  body: "ui", size: 0.65, glass: { front: ["btn"], back: ["pointer"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="btn">${solid(BTN, C, 1.4)}<path d="${LABEL}" fill="none" stroke="${P.base}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="pointer">${solid(POINTER, A, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="btn"><path d="${BTN}"/><path class="ko" d="${LABEL_F}"/></g>
  <g data-part="pointer"><path class="gap" d="${POINTER}"/><path class="t2" d="${POINTER}"/></g>`,
  line: `
  <g data-part="btn"><path class="s" d="${BTN}"/><path d="${LABEL}"/></g>
  <g data-part="pointer"><path class="s ac" d="${POINTER}"/></g>`,
  parts: { btn: null, pointer: null },
  motion: [
    { verb: "slide", part: "pointer", by: [1.5, 4.5], hold: 80, material: "whoosh", sfx: "key" },
    { verb: "press", part: "btn", depth: 2.4, delay: 420, hold: 90, sfx: "none" },
  ],
  pen: { 0: [17, 7.4], 2: [6.2, 6.2] },
};

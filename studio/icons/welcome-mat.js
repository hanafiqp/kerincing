import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A6B", shade: "#D9534A", light: "#FFE2DD", heart: "#FFF4E2", fringe: "#C9443B" };
// A doormat on the floor, seen a little from above (wider at the front), with a heart woven in.
// Someone steps on it: it squashes, and the heart pops hello.
const MAT = "M10.5 15 H37.5 A2 2 0 0 1 39.4 16.4 L43.6 31.6 A2 2 0 0 1 41.7 34 H6.3 A2 2 0 0 1 4.4 31.6 L8.6 16.4 A2 2 0 0 1 10.5 15 Z";
const BORDER = "M12.6 18.5 H35.4 L39 30.5 H9 Z";
const HEART = "M24 30 C18.6 26.2 17.4 23.5 17.4 21.6 A3.3 3.3 0 0 1 24 20.4 A3.3 3.3 0 0 1 30.6 21.6 C30.6 23.5 29.4 26.2 24 30 Z";
export default {
  name: "welcome-mat", label: "Welcome mat", group: "Hotel room", story: "Stepped on, heart pops hello", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mat">${solid(MAT, C, 1.8)}
    <path class="dt" d="${BORDER}" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linejoin="round" opacity=".7"/>
    <g data-part="heart"><path d="${HEART}" fill="${C.heart}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="mat"><path d="${MAT}"/>
    <g data-part="heart"><path class="ko" d="${HEART}"/></g></g>`,
  line: `
  <g data-part="mat"><path class="s" d="${MAT}"/>
    <g data-part="heart"><path class="s lt" d="${HEART}"/></g></g>`,
  parts: { mat: null, heart: "mat" },
  motion: [
    { verb: "press", part: "mat", depth: 1.4, sfx: "success" },
    { verb: "pop", part: "heart", scale: 1.4, delay: 60, tone: "none" },
  ],
  pen: { 0: [31.4, 7.3] },
};

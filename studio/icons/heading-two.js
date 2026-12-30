import { solid } from "./kit.js";
const C = { base: "#4F7BFF", shade: "#345BD6", num: "#FFC83D", numShade: "#DB9E0F" };
// The heading icons share this fat H; only the number beside it changes.
const H = "M6 8 H10 A2 2 0 0 1 12 10 V20 H20 V10 A2 2 0 0 1 22 8 H26 A2 2 0 0 1 28 10 V38 A2 2 0 0 1 26 40 H22 A2 2 0 0 1 20 38 V27.5 H12 V38 A2 2 0 0 1 10 40 H6 A2 2 0 0 1 4 38 V10 A2 2 0 0 1 6 8 Z";
const NUM = "M31.25 24.5 A6.75 6.75 0 1 1 43.17 28.84 L38.42 34.5 H42.5 A1.5 1.5 0 0 1 44 36 V38.5 A1.5 1.5 0 0 1 42.5 40 H33 A1.5 1.5 0 0 1 31.5 38.5 V35.2 A2 2 0 0 1 31.96 33.9 L38.96 25.3 A1.25 1.25 0 1 0 36.75 24.5 A2.75 2.75 0 0 1 31.25 24.5 Z";
export default {
  name: "heading-two", label: "Heading 2", group: "Text format", story: "The 2 hops twice beside the H", color: C.base, accent: C.num,
  body: "wood", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter">${solid(H, C)}<rect class="hl" x="6.2" y="10.5" width="1.8" height="9" rx=".9" fill="#fff" opacity=".4"/></g>
  <g data-part="num">${solid(NUM, { base: C.num, shade: C.numShade }, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${H}"/></g>
  <g data-part="num"><path d="${NUM}"/></g>`,
  line: `
  <g data-part="letter"><path class="s" d="${H}"/></g>
  <g data-part="num"><path class="s ac" d="${NUM}"/></g>`,
  parts: { letter: null, num: null },
  motion: [
    { verb: "slide", part: "num", by: [0, -9], hold: 0, material: "none", sfx: "key", sfxAt: 360 },
    { verb: "press", part: "letter", depth: 1.5, delay: 340, sfx: "none" },
    { verb: "slide", part: "num", by: [0, -9], hold: 0, material: "none", delay: 560, sfx: "key", sfxAt: 360 },
    { verb: "press", part: "letter", depth: 1.5, delay: 900, sfx: "none" },
  ],
  pen: { 0: "M24 9.36 L24 38.63 M8 38.63 L8 9.36 M8 23.75 L24 23.75", 1: [15.2, 6.3] },
};

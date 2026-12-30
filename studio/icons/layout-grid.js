import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#4C7DFF", shade: "#3a5fc2" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const TL = "M8.5 7 H18 A3.5 3.5 0 0 1 21.5 10.5 V18 A3.5 3.5 0 0 1 18 21.5 H8.5 A3.5 3.5 0 0 1 5 18 V10.5 A3.5 3.5 0 0 1 8.5 7 Z";
const TR = "M30 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V18 A3.5 3.5 0 0 1 39.5 21.5 H30 A3.5 3.5 0 0 1 26.5 18 V10.5 A3.5 3.5 0 0 1 30 7 Z";
const BR = "M30 26.5 H39.5 A3.5 3.5 0 0 1 43 30 V37.5 A3.5 3.5 0 0 1 39.5 41 H30 A3.5 3.5 0 0 1 26.5 37.5 V30 A3.5 3.5 0 0 1 30 26.5 Z";
const BL = "M8.5 26.5 H18 A3.5 3.5 0 0 1 21.5 30 V37.5 A3.5 3.5 0 0 1 18 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V30 A3.5 3.5 0 0 1 8.5 26.5 Z";
export default {
  name: "layout-grid", label: "Grid layout", group: "Layout", story: "Four tiles pop up one by one", color: C.base, accent: "#FFC933",
  body: "ui", size: 0.8, glass: { back: ["tr", "bl"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tl">${solid(TL, C, 1.4)}</g>
  <g data-part="tr">${solid(TR, A, 1.4)}</g>
  <g data-part="br">${solid(BR, C, 1.4)}</g>
  <g data-part="bl">${solid(BL, P, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="tl"><path d="${TL}"/></g>
  <g data-part="tr"><path class="t2" d="${TR}"/></g>
  <g data-part="br"><path d="${BR}"/></g>
  <g data-part="bl"><path class="t2" d="${BL}"/></g>`,
  line: `
  <g data-part="tl"><path class="s" d="${TL}"/></g>
  <g data-part="tr"><path class="s ac" d="${TR}"/></g>
  <g data-part="br"><path class="s" d="${BR}"/></g>
  <g data-part="bl"><path class="s lt" d="${BL}"/></g>`,
  parts: { tl: null, tr: null, br: null, bl: null },
  motion: [
    { verb: "pop", part: "tl", scale: 1.2, sfx: "dots" },
    { verb: "pop", part: "tr", scale: 1.2, delay: 110, sfx: "none" },
    { verb: "pop", part: "br", scale: 1.2, delay: 220, sfx: "none" },
    { verb: "pop", part: "bl", scale: 1.2, delay: 330, sfx: "none" },
  ],
  pen: { 0: [14.6, 5.6], 1: [14.6, 5.6] },
};

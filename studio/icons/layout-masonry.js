import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#F062B0", shade: "#b64a86" };
const A = { base: "#8E7BFF", shade: "#7262cc" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const A1 = "M8 7 H11.3 A3 3 0 0 1 14.3 10 V24 A3 3 0 0 1 11.3 27 H8 A3 3 0 0 1 5 24 V10 A3 3 0 0 1 8 7 Z";
const A2 = "M8 32 H11.3 A3 3 0 0 1 14.3 35 V38 A3 3 0 0 1 11.3 41 H8 A3 3 0 0 1 5 38 V35 A3 3 0 0 1 8 32 Z";
const B1 = "M22.35 7 H25.65 A3 3 0 0 1 28.65 10 V14 A3 3 0 0 1 25.65 17 H22.35 A3 3 0 0 1 19.35 14 V10 A3 3 0 0 1 22.35 7 Z";
const B2 = "M22.35 22 H25.65 A3 3 0 0 1 28.65 25 V38 A3 3 0 0 1 25.65 41 H22.35 A3 3 0 0 1 19.35 38 V25 A3 3 0 0 1 22.35 22 Z";
const C1 = "M36.7 7 H40 A3 3 0 0 1 43 10 V19 A3 3 0 0 1 40 22 H36.7 A3 3 0 0 1 33.7 19 V10 A3 3 0 0 1 36.7 7 Z";
const C2 = "M36.7 27 H40 A3 3 0 0 1 43 30 V38 A3 3 0 0 1 40 41 H36.7 A3 3 0 0 1 33.7 38 V30 A3 3 0 0 1 36.7 27 Z";
export default {
  name: "layout-masonry", label: "Masonry layout", group: "Layout", story: "Bricks of all heights drop into place", color: C.base, accent: "#8E7BFF",
  body: "ui", size: 1.3, glass: { back: ["a2", "b1", "c1"], front: ["a1", "b2", "c2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="a1">${solid(A1, C, 1.4)}</g>
  <g data-part="a2">${solid(A2, A, 1.4)}</g>
  <g data-part="b1">${solid(B1, P, 1.4)}</g>
  <g data-part="b2">${solid(B2, C, 1.4)}</g>
  <g data-part="c1">${solid(C1, A, 1.4)}</g>
  <g data-part="c2">${solid(C2, C, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="a1"><path d="${A1}"/></g>
  <g data-part="a2"><path class="t2" d="${A2}"/></g>
  <g data-part="b1"><path class="t2" d="${B1}"/></g>
  <g data-part="b2"><path d="${B2}"/></g>
  <g data-part="c1"><path class="t2" d="${C1}"/></g>
  <g data-part="c2"><path d="${C2}"/></g>`,
  line: `
  <g data-part="a1"><path class="s" d="${A1}"/></g>
  <g data-part="a2"><path class="s ac" d="${A2}"/></g>
  <g data-part="b1"><path class="s lt" d="${B1}"/></g>
  <g data-part="b2"><path class="s" d="${B2}"/></g>
  <g data-part="c1"><path class="s ac" d="${C1}"/></g>
  <g data-part="c2"><path class="s" d="${C2}"/></g>`,
  parts: { a1: null, a2: null, b1: null, b2: null, c1: null, c2: null },
  motion: [
    { verb: "slide", part: "a2", by: [0, -3.5], hold: 0, material: "drawer", sfx: "dots" },
    { verb: "slide", part: "b2", by: [0, -3.5], hold: 0, material: "none", delay: 70 },
    { verb: "slide", part: "c2", by: [0, -3.5], hold: 0, material: "none", delay: 140 },
    { verb: "slide", part: "a1", by: [0, -3.5], hold: 0, material: "drawer", delay: 210, sfx: "none" },
    { verb: "slide", part: "b1", by: [0, -3.5], hold: 0, material: "none", delay: 280 },
    { verb: "slide", part: "c1", by: [0, -3.5], hold: 0, material: "none", delay: 350 },
  ],
  pen: { 0: [9.8, 5.6], 3: [9.8, 5.6] },
};

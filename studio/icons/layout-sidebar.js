import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#8B5CF6", shade: "#6a46bb" };
const A = { base: "#FF9AC1", shade: "#cc7b9a" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const SIDE = "M8.5 7 H12.5 A3.5 3.5 0 0 1 16 10.5 V37.5 A3.5 3.5 0 0 1 12.5 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V10.5 A3.5 3.5 0 0 1 8.5 7 Z";
const PAGE = "M24.5 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V37.5 A3.5 3.5 0 0 1 39.5 41 H24.5 A3.5 3.5 0 0 1 21 37.5 V10.5 A3.5 3.5 0 0 1 24.5 7 Z";
export default {
  name: "layout-sidebar", label: "Sidebar layout", group: "Layout", story: "Sidebar squeezes in, the page widens", color: C.base, accent: "#FF9AC1",
  body: "ui", size: 1, glass: { back: ["side"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="page">${solid(PAGE, C, 1.4)}</g>
  <g data-part="side">${solid(SIDE, A, 1.4)}<circle cx="10.5" cy="14" r="1.7" fill="${P.base}"/><circle cx="10.5" cy="20.5" r="1.7" fill="${P.base}"/><circle cx="10.5" cy="27" r="1.7" fill="${P.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="page"><path d="${PAGE}"/></g>
  <g data-part="side"><path class="t2" d="${SIDE}"/><circle class="ko" cx="10.5" cy="14" r="1.7"/><circle class="ko" cx="10.5" cy="20.5" r="1.7"/><circle class="ko" cx="10.5" cy="27" r="1.7"/></g>`,
  line: `
  <g data-part="page"><path class="s" d="${PAGE}"/></g>
  <g data-part="side"><path class="s ac" d="${SIDE}"/><circle class="dot" cx="10.5" cy="14" r="1.6"/><circle class="dot" cx="10.5" cy="20.5" r="1.6"/><circle class="dot" cx="10.5" cy="27" r="1.6"/></g>`,
  parts: { page: null, side: null },
  motion: [
    { verb: "open", part: "side", hinge: [5, 24], mode: "fold", axis: "x", fold: 0.4, hold: 260, sfx: "latch" },
    { verb: "open", part: "page", hinge: [43, 24], mode: "fold", axis: "x", fold: 1.3, hold: 260, sfx: "none" },
  ],
  pen: { 0: [22.4, 7.3], 1: [11, 6.2] },
};

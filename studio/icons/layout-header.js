import { solid } from "./kit.js";
// Layout family: separate tiles that fill one 38 x 34 page (x 5..43, y 7..41) with gaps of 5.
const C = { base: "#14B8A6", shade: "#0f8c7e" };
const A = { base: "#FFC933", shade: "#cca129" };
const HEAD = "M8.5 7 H39.5 A3.5 3.5 0 0 1 43 10.5 V13.5 A3.5 3.5 0 0 1 39.5 17 H8.5 A3.5 3.5 0 0 1 5 13.5 V10.5 A3.5 3.5 0 0 1 8.5 7 Z";
const PAGE = "M8.5 22 H39.5 A3.5 3.5 0 0 1 43 25.5 V37.5 A3.5 3.5 0 0 1 39.5 41 H8.5 A3.5 3.5 0 0 1 5 37.5 V25.5 A3.5 3.5 0 0 1 8.5 22 Z";
const NAV = "M28 12 L37 12";
const NAV_F = "M28 10.5 L37 10.5 A1.5 1.5 0 0 1 37 13.5 L28 13.5 A1.5 1.5 0 0 1 28 10.5 Z";
export default {
  name: "layout-header", label: "Header layout", group: "Layout", story: "Header grows tall, then tucks back", color: C.base, accent: "#FFC933",
  body: "ui", size: 1.2, glass: { back: ["head"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="page">${solid(PAGE, C, 1.4)}</g>
  <g data-part="head">${solid(HEAD, A, 1.4)}<circle cx="11" cy="12" r="2" fill="${C.shade}"/><path d="${NAV}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="page"><path d="${PAGE}"/></g>
  <g data-part="head"><path class="t2" d="${HEAD}"/><circle class="ko" cx="11" cy="12" r="2"/><path class="ko" d="${NAV_F}"/></g>`,
  line: `
  <g data-part="page"><path class="s" d="${PAGE}"/></g>
  <g data-part="head"><path class="s ac" d="${HEAD}"/><circle class="dot" cx="11" cy="12" r="1.6"/><path d="${NAV}"/></g>`,
  parts: { page: null, head: null },
  motion: [
    { verb: "open", part: "head", hinge: [24, 7], mode: "fold", axis: "y", fold: 1.6, hold: 260, sfx: "latch" },
    { verb: "open", part: "page", hinge: [24, 41], mode: "fold", axis: "y", fold: 0.68, hold: 260, sfx: "none" },
  ],
  pen: { 0: [38, 7.4], 1: [23, 6.5] },
};

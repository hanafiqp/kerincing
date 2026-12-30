import { solid } from "./kit.js";
// Layout family: one big slide, its neighbours half hidden behind it, page dots below.
const C = { base: "#FF5D7E", shade: "#c24760" };
const A = { base: "#FFC933", shade: "#cca129" };
const PREV = "M7.5 10 H14.5 A3.5 3.5 0 0 1 18 13.5 V25.5 A3.5 3.5 0 0 1 14.5 29 H7.5 A3.5 3.5 0 0 1 4 25.5 V13.5 A3.5 3.5 0 0 1 7.5 10 Z";
const NEXT = "M33.5 10 H40.5 A3.5 3.5 0 0 1 44 13.5 V25.5 A3.5 3.5 0 0 1 40.5 29 H33.5 A3.5 3.5 0 0 1 30 25.5 V13.5 A3.5 3.5 0 0 1 33.5 10 Z";
const SLIDE = "M17.5 6 H30.5 A4 4 0 0 1 34.5 10 V28 A4 4 0 0 1 30.5 32 H17.5 A4 4 0 0 1 13.5 28 V10 A4 4 0 0 1 17.5 6 Z";
const NOW = "M20.8 39 A3.2 3.2 0 1 1 27.2 39 A3.2 3.2 0 1 1 20.8 39 Z";
export default {
  name: "carousel", label: "Carousel", group: "Layout", story: "Next slide swipes to the middle", color: C.base, accent: "#FFC933",
  body: "ui", size: 1, glass: { back: ["prev", "next"], front: ["slide"], top: ["now"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="prev">${solid(PREV, A, 1.4)}</g>
  <g data-part="next">${solid(NEXT, A, 1.4)}</g>
  <g data-part="slide">${solid(SLIDE, C, 1.4)}</g>
  <circle cx="14.5" cy="39" r="2" fill="${C.shade}"/><circle cx="33.5" cy="39" r="2" fill="${C.shade}"/>
  <g data-part="now"><path d="${NOW}" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="prev"><path d="${PREV}"/></g>
  <g data-part="next"><path d="${NEXT}"/></g>
  <g data-part="slide"><path class="gap" d="${SLIDE}"/><path d="${SLIDE}"/></g>
  <circle cx="14.5" cy="39" r="2"/><circle cx="33.5" cy="39" r="2"/>
  <g data-part="now"><path d="${NOW}"/></g>`,
  line: `
  <g data-part="prev"><path class="s ac" d="${PREV}"/></g>
  <g data-part="next"><path class="s ac" d="${NEXT}"/></g>
  <g data-part="slide"><path class="s" d="${SLIDE}"/></g>
  <circle class="dot" cx="14.5" cy="39" r="1.6"/><circle class="dot" cx="33.5" cy="39" r="1.6"/>
  <g data-part="now"><path class="s" d="${NOW}"/></g>`,
  parts: { prev: null, next: null, slide: null, now: null },
  motion: [
    { verb: "slide", part: "slide", by: [-12.5, -3], grow: 0.65, hold: 360, material: "whoosh", sfx: "glide" },
    { verb: "slide", part: "next", by: [-12.5, 3], grow: 1.5, hold: 360, material: "none" },
    { verb: "slide", part: "prev", by: [6, 0], grow: 0.7, hold: 360, material: "none" },
    { verb: "slide", part: "now", by: [9.5, 0], hold: 360, material: "switch", sfx: "none" },
  ],
  pen: { 0: [46.4, 6.2], 2: [25.4, 6.4] },
};

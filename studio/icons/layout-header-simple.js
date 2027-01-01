// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-header-simple",
  label: "Header layout simple",
  group: "Layout",
  story: "Header grows tall, then tucks back",
  color: "#14B8A6",
  accent: "#FFC933",
  body: "ui",
  size: 1.2,
  simple: "layout-header",
  line: `<g data-part="page"><path class="s" d="M10 23.5 H38 A5 5 0 0 1 43 28.5 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V28.5 A5 5 0 0 1 10 23.5 Z"/></g><g data-part="head"><path class="s" d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M10 23.5 H38 A5 5 0 0 1 43 28.5 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V28.5 A5 5 0 0 1 10 23.5 Z"/></g><g data-part="head"><path class="b" d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M10 23.5 H38 A5 5 0 0 1 43 28.5 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V28.5 A5 5 0 0 1 10 23.5 Z" fill="#14B8A6" stroke="#14B8A6"/></g><g data-part="head"><path d="M9 5 H39 A4 4 0 0 1 43 9 V12 A4 4 0 0 1 39 16 H9 A4 4 0 0 1 5 12 V9 A4 4 0 0 1 9 5 Z" fill="#14B8A6" stroke="#14B8A6"/></g></g></svg>`,
  parts: {page: null, head: null},
  motion: [{verb: "open", part: "head", hinge: [24, 7], mode: "fold", axis: "y", fold: 1.6, hold: 260, sfx: "latch"}, {verb: "open", part: "page", hinge: [24, 41], mode: "fold", axis: "y", fold: 0.68, hold: 260, sfx: "none"}],
};

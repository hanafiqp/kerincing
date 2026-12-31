// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-center-simple",
  label: "Layout center simple",
  group: "Layout",
  story: "Settles in the middle",
  color: "#2FC274",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-center",
  line: `<g data-part="frame"><path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/></g><g data-part="main"><path class="s lt" d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/></g><g data-part="main"><path class="ko i" d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="main"><path d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.14, sfx: "latch"}],
};

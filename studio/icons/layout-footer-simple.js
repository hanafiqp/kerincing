// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-footer-simple",
  label: "Layout footer simple",
  group: "Layout",
  story: "Footer slides up",
  color: "#2FC274",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-footer",
  line: `<g data-part="frame"><path class="s" d="M10 5 H38 A5 5 0 0 1 43 10 V19.5 A5 5 0 0 1 38 24.5 H10 A5 5 0 0 1 5 19.5 V10 A5 5 0 0 1 10 5 Z"/></g><g data-part="main"><path class="s" d="M9 32 H39 A4 4 0 0 1 43 36 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V36 A4 4 0 0 1 9 32 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 5 H38 A5 5 0 0 1 43 10 V19.5 A5 5 0 0 1 38 24.5 H10 A5 5 0 0 1 5 19.5 V10 A5 5 0 0 1 10 5 Z"/></g><g data-part="main"><path class="b" d="M9 32 H39 A4 4 0 0 1 43 36 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V36 A4 4 0 0 1 9 32 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 5 H38 A5 5 0 0 1 43 10 V19.5 A5 5 0 0 1 38 24.5 H10 A5 5 0 0 1 5 19.5 V10 A5 5 0 0 1 10 5 Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="main"><path d="M9 32 H39 A4 4 0 0 1 43 36 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V36 A4 4 0 0 1 9 32 Z" fill="#2FC274" stroke="#2FC274"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -2], hold: 50, material: "drawer", sfx: "latch"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-map-simple",
  label: "Layout map simple",
  group: "Page layouts",
  story: "A pin on the page",
  color: "#2FC274",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-map",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M16.5 6 V42"/></g><g data-part="main"><path class="s lt" d="M30.5 33.5 C26.6 29.6 24.4 26.8 24.4 22.8 A6.1 6.1 0 0 1 36.6 22.8 C36.6 26.8 34.4 29.6 30.5 33.5 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M16.5 6 V42"/></g><g data-part="main"><path class="ko i" d="M30.5 33.5 C26.6 29.6 24.4 26.8 24.4 22.8 A6.1 6.1 0 0 1 36.6 22.8 C36.6 26.8 34.4 29.6 30.5 33.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#2FC274" stroke="#2FC274"/><path d="M16.5 6 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M30.5 33.5 C26.6 29.6 24.4 26.8 24.4 22.8 A6.1 6.1 0 0 1 36.6 22.8 C36.6 26.8 34.4 29.6 30.5 33.5 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -2.4], hold: 50, sfx: "drop"}],
};

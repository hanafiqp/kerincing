// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-stats-simple",
  label: "Layout stats simple",
  group: "Page layouts",
  story: "Three numbers on top",
  color: "#3F9BFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-stats",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 19.5 H43 M17.7 6 V19.5 M30.3 6 V19.5"/></g><g data-part="main"><path d="M13 34 L20 28 L26.5 32.5 L35 27.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 19.5 H43"/><path class="ko i" d="M17.7 6 V19.5"/><path class="ko i" d="M30.3 6 V19.5"/></g><g data-part="main"><path class="ko i" d="M13 34 L20 28 L26.5 32.5 L35 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M5 19.5 H43" fill="none" stroke="#fff"/><path d="M17.7 6 V19.5" fill="none" stroke="#fff"/><path d="M30.3 6 V19.5" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M13 34 L20 28 L26.5 32.5 L35 27.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -1.8], hold: 50, sfx: "count"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-column-simple",
  label: "Table column simple",
  group: "Tables",
  story: "Column lights up",
  color: "#2FC274",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "table-column",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M15.2 6 V42 M32.8 6 V42"/></g><g data-part="main"><path d="M24 15 V33"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M15.2 6 V42"/><path class="ko i" d="M32.8 6 V42"/></g><g data-part="main"><path class="ko i" d="M24 15 V33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#2FC274" stroke="#2FC274"/><path d="M15.2 6 V42" fill="none" stroke="#fff"/><path d="M32.8 6 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M24 15 V33" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "rows"}],
};

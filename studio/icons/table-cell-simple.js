// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-cell-simple",
  label: "Table cell simple",
  group: "Tables",
  story: "Cell lights up",
  color: "#FF6FA5",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "table-cell",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 24 H43 M24 6 V42"/></g><g data-part="main"><path class="s ac" d="M12.5 13 H16.5 V17 H12.5 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 24 H43"/><path class="ko i" d="M24 6 V42"/></g><g data-part="main"><path class="ko b" d="M12.5 13 H16.5 V17 H12.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M5 24 H43" fill="none" stroke="#fff"/><path d="M24 6 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M12.5 13 H16.5 V17 H12.5 Z" fill="#fff" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.12, sfx: "step"}],
};

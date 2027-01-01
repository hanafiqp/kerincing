// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-pivot-simple",
  label: "Table pivot simple",
  group: "Tables",
  story: "Rows turn into columns",
  color: "#FF6B5E",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "table-pivot",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 17 H43 M17 6 V42"/></g><g data-part="main"><path d="M34 25 V29.5 A4 4 0 0 1 30 33.5 H26"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 17 H43"/><path class="ko i" d="M17 6 V42"/></g><g data-part="main"><path class="ko i" d="M34 25 V29.5 A4 4 0 0 1 30 33.5 H26"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M5 17 H43" fill="none" stroke="#fff"/><path d="M17 6 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M34 25 V29.5 A4 4 0 0 1 30 33.5 H26" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.05, sfx: "loop"}],
};

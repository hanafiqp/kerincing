// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-three-columns-simple",
  label: "Layout three columns simple",
  group: "Layout",
  story: "Middle column widens",
  color: "#FF6B5E",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-three-columns",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M17.7 6 V42"/></g><g data-part="main"><path d="M30.3 6 V42"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M17.7 6 V42"/></g><g data-part="main"><path class="ko i" d="M30.3 6 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M17.7 6 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M30.3 6 V42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.07, material: "zip", sfx: "rows"}],
};

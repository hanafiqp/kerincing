// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-freeze-simple",
  label: "Table freeze simple",
  group: "Tables",
  story: "First column stays put",
  color: "#46B8F0",
  accent: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "table-freeze",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M18 18 H43 M18 30 H43"/></g><g data-part="main"><path d="M18 6 V42"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M18 18 H43"/><path class="ko i" d="M18 30 H43"/></g><g data-part="main"><path class="ko i" d="M18 6 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#46B8F0" stroke="#46B8F0"/><path d="M18 18 H43" fill="none" stroke="#fff"/><path d="M18 30 H43" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M18 6 V42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [-1.6, 0], hold: 50, sfx: "latch"}],
};

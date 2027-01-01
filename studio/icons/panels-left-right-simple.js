// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panels-left-right-simple",
  label: "Panels left right simple",
  group: "Page layouts",
  story: "Both sides fold in",
  color: "#5B7CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "panels-left-right",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path d="M16.5 6 V42 M31.5 6 V42"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path class="ko i" d="M16.5 6 V42"/><path class="ko i" d="M31.5 6 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><g data-part="main"><path d="M16.5 6 V42" fill="none" stroke="#fff"/><path d="M31.5 6 V42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.05, sfx: "latch"}],
};

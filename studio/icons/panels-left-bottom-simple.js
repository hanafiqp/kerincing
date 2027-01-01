// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panels-left-bottom-simple",
  label: "Panels left bottom simple",
  group: "Page layouts",
  story: "Two panels meet down left",
  color: "#FF6FA5",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "panels-left-bottom",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path d="M18 6 V42 M18 30 H43"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path class="ko i" d="M18 6 V42"/><path class="ko i" d="M18 30 H43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/></g><g data-part="main"><path d="M18 6 V42" fill="none" stroke="#fff"/><path d="M18 30 H43" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [-1.4, 1.4], hold: 50, sfx: "latch"}],
};

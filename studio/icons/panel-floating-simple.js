// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "panel-floating-simple",
  label: "Panel floating simple",
  group: "Page layouts",
  story: "A panel floats on top",
  color: "#16B8C4",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "panel-floating",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path class="s lt" d="M26.5 14.5 H31.5 A3.5 3.5 0 0 1 35 18 V30 A3.5 3.5 0 0 1 31.5 33.5 H26.5 A3.5 3.5 0 0 1 23 30 V18 A3.5 3.5 0 0 1 26.5 14.5 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="main"><path class="ko i" d="M26.5 14.5 H31.5 A3.5 3.5 0 0 1 35 18 V30 A3.5 3.5 0 0 1 31.5 33.5 H26.5 A3.5 3.5 0 0 1 23 30 V18 A3.5 3.5 0 0 1 26.5 14.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#16B8C4" stroke="#16B8C4"/></g><g data-part="main"><path d="M26.5 14.5 H31.5 A3.5 3.5 0 0 1 35 18 V30 A3.5 3.5 0 0 1 31.5 33.5 H26.5 A3.5 3.5 0 0 1 23 30 V18 A3.5 3.5 0 0 1 26.5 14.5 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "pop"}],
};

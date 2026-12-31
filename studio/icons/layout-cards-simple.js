// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-cards-simple",
  label: "Layout cards simple",
  group: "Layout",
  story: "Card hops forward",
  color: "#8B6CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-cards",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M14 15.5 V32.5 M34 15.5 V32.5"/></g><g data-part="main"><path d="M24 15.5 V32.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M14 15.5 V32.5"/><path class="ko i" d="M34 15.5 V32.5"/></g><g data-part="main"><path class="ko i" d="M24 15.5 V32.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#8B6CFF" stroke="#8B6CFF"/><path d="M14 15.5 V32.5" fill="none" stroke="#fff"/><path d="M34 15.5 V32.5" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M24 15.5 V32.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, -2.4], hold: 50, sfx: "count"}],
};

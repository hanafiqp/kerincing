// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-shop-simple",
  label: "Layout shop simple",
  group: "Page layouts",
  story: "The basket slides in",
  color: "#FF6FA5",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-shop",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 17.5 H43"/></g><g data-part="main"><path class="s lt" d="M15 26 L17 34 H31 L33 26 Z"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 17.5 H43"/></g><g data-part="main"><path class="ko i" d="M15 26 L17 34 H31 L33 26 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M5 17.5 H43" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M15 26 L17 34 H31 L33 26 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [-2, 0], hold: 50, sfx: "arrive"}],
};

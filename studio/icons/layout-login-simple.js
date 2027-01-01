// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-login-simple",
  label: "Layout login simple",
  group: "Page layouts",
  story: "Two fields and a key",
  color: "#8B6CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-login",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><circle class="pt" cx="24" cy="15.5" r="3.6"/></g><g data-part="main"><path d="M14.5 25.5 H33.5 M14.5 33.5 H33.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><circle class="ko pt" cx="24" cy="15.5" r="3.6"/></g><g data-part="main"><path class="ko i" d="M14.5 25.5 H33.5"/><path class="ko i" d="M14.5 33.5 H33.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#8B6CFF" stroke="#8B6CFF"/><circle cx="24" cy="15.5" r="3.6" fill="#fff"/></g><g data-part="main"><path d="M14.5 25.5 H33.5" fill="none" stroke="#fff"/><path d="M14.5 33.5 H33.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, 1.8], hold: 50, sfx: "latch"}],
};

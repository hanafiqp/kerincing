// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-navbar-simple",
  label: "Layout navbar simple",
  group: "Layout",
  story: "Menu items light up",
  color: "#3F9BFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-navbar",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 20 H43"/></g><g data-part="main"><path d="M26 13 H35"/></g><circle class="pt" cx="13" cy="13" r="2.4"/>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 20 H43"/></g><g data-part="main"><path class="ko i" d="M26 13 H35"/></g><circle class="ko pt" cx="13" cy="13" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M5 20 H43" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M26 13 H35" fill="none" stroke="#fff"/></g><circle cx="13" cy="13" r="2.4" fill="#fff"/></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "latch"}],
};

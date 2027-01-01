// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mobile-navbar-simple",
  label: "Mobile navbar simple",
  group: "Page layouts",
  story: "Bottom bar answers a thumb",
  color: "#5B7CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 0.6,
  simple: "mobile-navbar",
  line: `<g data-part="frame"><path class="s" d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z"/><path d="M11 30.5 H37"/></g><g data-part="main"><circle class="pt" cx="24" cy="37.4" r="2.4"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z"/><path class="ko i" d="M11 30.5 H37"/></g><g data-part="main"><circle class="ko pt" cx="24" cy="37.4" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z" fill="#5B7CFF" stroke="#5B7CFF"/><path d="M11 30.5 H37" fill="none" stroke="#fff"/></g><g data-part="main"><circle cx="24" cy="37.4" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.14, sfx: "dots"}],
};

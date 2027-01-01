// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-gallery-simple",
  label: "Layout gallery simple",
  group: "Page layouts",
  story: "Pictures light up",
  color: "#FF6FA5",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-gallery",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M5 29.5 H43 M17.7 29.5 V42 M30.3 29.5 V42"/></g><g data-part="main"><path d="M12 22 L18.5 15 L23.5 20 L28 15.5 L35.5 22"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M5 29.5 H43"/><path class="ko i" d="M17.7 29.5 V42"/><path class="ko i" d="M30.3 29.5 V42"/></g><g data-part="main"><path class="ko i" d="M12 22 L18.5 15 L23.5 20 L28 15.5 L35.5 22"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M5 29.5 H43" fill="none" stroke="#fff"/><path d="M17.7 29.5 V42" fill="none" stroke="#fff"/><path d="M30.3 29.5 V42" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M12 22 L18.5 15 L23.5 20 L28 15.5 L35.5 22" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.1, sfx: "view"}],
};

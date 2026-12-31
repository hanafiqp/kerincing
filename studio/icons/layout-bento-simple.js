// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-bento-simple",
  label: "Layout bento simple",
  group: "Layout",
  story: "Boxes settle in",
  color: "#FF8F4A",
  accent: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "layout-bento",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M27 6 V42 M27 19 H43"/></g><g data-part="main"><path d="M5 29 H27"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M27 6 V42"/><path class="ko i" d="M27 19 H43"/></g><g data-part="main"><path class="ko i" d="M5 29 H27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#FF8F4A" stroke="#FF8F4A"/><path d="M27 6 V42" fill="none" stroke="#fff"/><path d="M27 19 H43" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M5 29 H27" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "pop", part: "main", scale: 1.08, sfx: "dots"}],
};

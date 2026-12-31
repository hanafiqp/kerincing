// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "circle-simple",
  label: "Circle simple",
  group: "Basics",
  story: "Pops like a bubble",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "circle",
  line: `<g data-part="sign"><path class="s" d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z"/></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M4.6 24 A19.4 19.4 0 1 0 43.4 24 A19.4 19.4 0 1 0 4.6 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "pop", part: "sign", scale: 1.12, sfx: "round"}],
};

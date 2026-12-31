// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-circle-simple",
  label: "Arrow left circle simple",
  group: "Basic circles",
  story: "Button swells, arrow darts",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "arrow-left-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M32.61 24 L16.23 24 M23.16 31.35 L15.81 24 L23.16 16.65"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M32.61 24 L16.23 24"/><path class="ko i" d="M23.16 31.35 L15.81 24 L23.16 16.65"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M32.61 24 L16.23 24" fill="none" stroke="#fff"/><path d="M23.16 31.35 L15.81 24 L23.16 16.65" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150}],
};

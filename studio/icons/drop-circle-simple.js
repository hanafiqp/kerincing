// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "drop-circle-simple",
  label: "Drop circle simple",
  group: "Things on a circle",
  story: "Button swells, drop falls",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "drop-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 15.07 C26.98 19.16 30.51 22.88 30.51 26.42 A6.51 6.51 0 0 1 17.49 26.42 C17.49 22.88 21.02 19.16 24 15.07 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 15.07 C26.98 19.16 30.51 22.88 30.51 26.42 A6.51 6.51 0 0 1 17.49 26.42 C17.49 22.88 21.02 19.16 24 15.07 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M24 15.07 C26.98 19.16 30.51 22.88 30.51 26.42 A6.51 6.51 0 0 1 17.49 26.42 C17.49 22.88 21.02 19.16 24 15.07 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, 4], hold: 70, sfx: "drip", delay: 150}],
};

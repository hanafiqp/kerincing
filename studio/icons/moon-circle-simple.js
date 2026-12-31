// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "moon-circle-simple",
  label: "Moon circle simple",
  group: "Things on a circle",
  story: "Button swells, moon rocks",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "moon-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M25.67 15.63 A8.56 8.56 0 1 0 32.37 26.79 A6.88 6.88 0 0 1 25.67 15.63 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M25.67 15.63 A8.56 8.56 0 1 0 32.37 26.79 A6.88 6.88 0 0 1 25.67 15.63 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M25.67 15.63 A8.56 8.56 0 1 0 32.37 26.79 A6.88 6.88 0 0 1 25.67 15.63 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "round", delay: 150}],
};

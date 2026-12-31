// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "percent-circle-simple",
  label: "Percent circle simple",
  group: "Basic circles",
  story: "Button swells, percent tilts",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "percent-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M21.17 18.96 A2.84 2.84 0 0 1 18.33 21.8 A2.84 2.84 0 0 1 15.49 18.96 A2.84 2.84 0 0 1 18.33 16.12 A2.84 2.84 0 0 1 21.17 18.96 Z"/><path class="s ac" d="M32.51 29.04 A2.84 2.84 0 0 1 29.67 31.88 A2.84 2.84 0 0 1 26.83 29.04 A2.84 2.84 0 0 1 29.67 26.2 A2.84 2.84 0 0 1 32.51 29.04 Z"/><path d="M17.7 31.56 L30.3 16.44"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.7 31.56 L30.3 16.44"/><path class="ko i" d="M21.17 18.96 A2.84 2.84 0 0 1 18.33 21.8 A2.84 2.84 0 0 1 15.49 18.96 A2.84 2.84 0 0 1 18.33 16.12 A2.84 2.84 0 0 1 21.17 18.96 Z"/><path class="ko i" d="M32.51 29.04 A2.84 2.84 0 0 1 29.67 31.88 A2.84 2.84 0 0 1 26.83 29.04 A2.84 2.84 0 0 1 29.67 26.2 A2.84 2.84 0 0 1 32.51 29.04 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M17.7 31.56 L30.3 16.44" fill="none" stroke="#fff"/><path d="M21.17 18.96 A2.84 2.84 0 0 1 18.33 21.8 A2.84 2.84 0 0 1 15.49 18.96 A2.84 2.84 0 0 1 18.33 16.12 A2.84 2.84 0 0 1 21.17 18.96 Z" fill="none" stroke="#fff"/><path d="M32.51 29.04 A2.84 2.84 0 0 1 29.67 31.88 A2.84 2.84 0 0 1 26.83 29.04 A2.84 2.84 0 0 1 29.67 26.2 A2.84 2.84 0 0 1 32.51 29.04 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150}],
};

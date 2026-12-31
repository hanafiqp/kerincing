// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-left-circle-simple",
  label: "Chevrons left circle simple",
  group: "Basic circles",
  story: "Button swells, chevrons skip twice",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "chevrons-left-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M23.79 31.35 L16.65 24 L23.79 16.65 M32.82 31.35 L25.68 24 L32.82 16.65"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M23.79 31.35 L16.65 24 L23.79 16.65"/><path class="ko i" d="M32.82 31.35 L25.68 24 L32.82 16.65"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M23.79 31.35 L16.65 24 L23.79 16.65" fill="none" stroke="#fff"/><path d="M32.82 31.35 L25.68 24 L32.82 16.65" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [-4, 0], hold: 70, beats: 2, sfx: "leap", delay: 150}],
};

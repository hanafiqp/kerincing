// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-up-circle-simple",
  label: "Chevrons up circle simple",
  group: "Basic circles",
  story: "Button swells, chevrons skip twice",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "chevrons-up-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.65 23.79 L24 16.65 L31.35 23.79 M16.65 32.82 L24 25.68 L31.35 32.82"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.65 23.79 L24 16.65 L31.35 23.79"/><path class="ko i" d="M16.65 32.82 L24 25.68 L31.35 32.82"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16.65 23.79 L24 16.65 L31.35 23.79" fill="none" stroke="#fff"/><path d="M16.65 32.82 L24 25.68 L31.35 32.82" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -4], hold: 70, beats: 2, sfx: "leapup", delay: 150}],
};

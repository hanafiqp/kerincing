// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-circle-simple",
  label: "Bookmark circle simple",
  group: "Basic circles",
  story: "Button swells, ribbon drops",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "bookmark-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.49 16.86 Q17.49 14.76 19.59 14.76 L28.41 14.76 Q30.51 14.76 30.51 16.86 L30.51 32.19 Q30.51 33.66 29.38 32.74 L24.65 28.94 Q24 28.41 23.35 28.94 L18.62 32.74 Q17.49 33.66 17.49 32.19 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.49 16.86 Q17.49 14.76 19.59 14.76 L28.41 14.76 Q30.51 14.76 30.51 16.86 L30.51 32.19 Q30.51 33.66 29.38 32.74 L24.65 28.94 Q24 28.41 23.35 28.94 L18.62 32.74 Q17.49 33.66 17.49 32.19 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M17.49 16.86 Q17.49 14.76 19.59 14.76 L28.41 14.76 Q30.51 14.76 30.51 16.86 L30.51 32.19 Q30.51 33.66 29.38 32.74 L24.65 28.94 Q24 28.41 23.35 28.94 L18.62 32.74 Q17.49 33.66 17.49 32.19 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, 4], hold: 70, sfx: "tuck", delay: 150}],
};

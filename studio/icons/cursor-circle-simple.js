// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-circle-simple",
  label: "Cursor circle simple",
  group: "Signs on a circle",
  story: "Button swells, pointer taps",
  color: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "cursor-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [-3, -3], hold: 70, sfx: "key", delay: 150}],
};

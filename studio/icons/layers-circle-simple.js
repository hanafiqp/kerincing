// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layers-circle-simple",
  label: "Layers circle simple",
  group: "Signs on a circle",
  story: "Button swells, sheets part",
  color: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "layers-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/><path d="M16.75 25.86 L24 30.14 L31.25 25.86"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z"/><path class="ko i" d="M16.75 25.86 L24 30.14 L31.25 25.86"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M22.87 16.09 Q24 15.44 25.13 16.09 L31.61 19.81 Q32.74 20.47 31.61 21.12 L25.13 24.84 Q24 25.49 22.87 24.84 L16.39 21.12 Q15.26 20.47 16.39 19.81 Z" fill="none" stroke="#fff"/><path d="M16.75 25.86 L24 30.14 L31.25 25.86" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rows", delay: 150}],
};

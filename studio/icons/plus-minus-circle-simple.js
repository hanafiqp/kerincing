// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-minus-circle-simple",
  label: "Plus minus circle simple",
  group: "Signs on a circle",
  story: "Button swells, plus and minus trade places",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "plus-minus-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 15.63 L24 26.05 M18.79 20.84 L29.21 20.84 M18.79 31.07 L29.21 31.07"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 15.63 L24 26.05"/><path class="ko i" d="M18.79 20.84 L29.21 20.84"/><path class="ko i" d="M18.79 31.07 L29.21 31.07"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M24 15.63 L24 26.05" fill="none" stroke="#fff"/><path d="M18.79 20.84 L29.21 20.84" fill="none" stroke="#fff"/><path d="M18.79 31.07 L29.21 31.07" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "updown", delay: 150}],
};

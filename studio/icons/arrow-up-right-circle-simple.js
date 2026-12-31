// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-right-circle-simple",
  label: "Arrow up right circle simple",
  group: "Basic circles",
  story: "Button swells, arrow darts",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "arrow-up-right-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M18.28 29.72 L29.16 18.84 M19.67 18.56 L29.44 18.56 L29.44 28.33"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M18.28 29.72 L29.16 18.84"/><path class="ko i" d="M19.67 18.56 L29.44 18.56 L29.44 28.33"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M18.28 29.72 L29.16 18.84" fill="none" stroke="#fff"/><path d="M19.67 18.56 L29.44 18.56 L29.44 28.33" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [3.5, -3.5], hold: 70, sfx: "rise", delay: 150}],
};

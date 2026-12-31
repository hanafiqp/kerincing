// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-left-circle-simple",
  label: "Arrow down left circle simple",
  group: "Basic circles",
  story: "Button swells, arrow darts",
  color: "#FF6FA5",
  body: "ui",
  size: 1,
  simple: "arrow-down-left-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M29.72 18.28 L18.84 29.16 M28.33 29.44 L18.56 29.44 L18.56 19.67"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M29.72 18.28 L18.84 29.16"/><path class="ko i" d="M28.33 29.44 L18.56 29.44 L18.56 19.67"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF6FA5" stroke="#FF6FA5"/><g data-part="mark"><path d="M29.72 18.28 L18.84 29.16" fill="none" stroke="#fff"/><path d="M28.33 29.44 L18.56 29.44 L18.56 19.67" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [-3.5, 3.5], hold: 70, sfx: "fall", delay: 150}],
};

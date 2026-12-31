// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-circle-simple",
  label: "Text circle simple",
  group: "Basic circles",
  story: "Button swells, letter types in",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "text-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.86 19.38 L16.86 16.44 L31.14 16.44 L31.14 19.38 M24 16.44 L24 31.98"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.86 19.38 L16.86 16.44 L31.14 16.44 L31.14 19.38"/><path class="ko i" d="M24 16.44 L24 31.98"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M16.86 19.38 L16.86 16.44 L31.14 16.44 L31.14 19.38" fill="none" stroke="#fff"/><path d="M24 16.44 L24 31.98" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "press", depth: 1.8, sfx: "key", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sort-circle-simple",
  label: "Sort circle simple",
  group: "Basic circles",
  story: "Button swells, arrows swap",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "sort-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M19.17 31.56 L19.17 16.44 M15.18 20.22 L19.17 16.23 L23.16 20.22 M28.83 16.44 L28.83 31.56 M32.82 27.78 L28.83 31.77 L24.84 27.78"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M19.17 31.56 L19.17 16.44"/><path class="ko i" d="M15.18 20.22 L19.17 16.23 L23.16 20.22"/><path class="ko i" d="M28.83 16.44 L28.83 31.56"/><path class="ko i" d="M32.82 27.78 L28.83 31.77 L24.84 27.78"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M19.17 31.56 L19.17 16.44" fill="none" stroke="#fff"/><path d="M15.18 20.22 L19.17 16.23 L23.16 20.22" fill="none" stroke="#fff"/><path d="M28.83 16.44 L28.83 31.56" fill="none" stroke="#fff"/><path d="M32.82 27.78 L28.83 31.77 L24.84 27.78" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "swap", delay: 150}],
};

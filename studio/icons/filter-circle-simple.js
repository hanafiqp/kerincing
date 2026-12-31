// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-circle-simple",
  label: "Filter circle simple",
  group: "Signs on a circle",
  story: "Button swells, lines narrow",
  color: "#9B6BFF",
  body: "ui",
  size: 1,
  simple: "filter-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.56 18.61 L31.44 18.61 M19.54 24 L28.46 24 M22.51 29.39 L25.49 29.39"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.56 18.61 L31.44 18.61"/><path class="ko i" d="M19.54 24 L28.46 24"/><path class="ko i" d="M22.51 29.39 L25.49 29.39"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M16.56 18.61 L31.44 18.61" fill="none" stroke="#fff"/><path d="M19.54 24 L28.46 24" fill="none" stroke="#fff"/><path d="M22.51 29.39 L25.49 29.39" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "shrink", delay: 150}],
};

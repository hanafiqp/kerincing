// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-circle-simple",
  label: "Mail circle simple",
  group: "Basic circles",
  story: "Button swells, letter hops",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "mail-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z"/><path d="M17.91 21.06 L24 25.68 L30.09 21.06"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z"/><path class="ko i" d="M17.91 21.06 L24 25.68 L30.09 21.06"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z" fill="none" stroke="#fff"/><path d="M17.91 21.06 L24 25.68 L30.09 21.06" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rustle", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-circle-simple",
  label: "Plug circle simple",
  group: "Things on a circle",
  story: "Button swells, plug goes in",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "plug-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z"/><path d="M21.02 15.63 L21.02 19.54 M26.98 15.63 L26.98 19.54 M24 29.58 L24 32.56"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z"/><path class="ko i" d="M21.02 15.63 L21.02 19.54"/><path class="ko i" d="M26.98 15.63 L26.98 19.54"/><path class="ko i" d="M24 29.58 L24 32.56"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z" fill="none" stroke="#fff"/><path d="M21.02 15.63 L21.02 19.54" fill="none" stroke="#fff"/><path d="M26.98 15.63 L26.98 19.54" fill="none" stroke="#fff"/><path d="M24 29.58 L24 32.56" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "connect", delay: 150}],
};

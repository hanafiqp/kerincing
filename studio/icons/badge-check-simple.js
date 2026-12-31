// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "badge-check-simple",
  label: "Badge check simple",
  group: "Basic badges",
  story: "Seal turns, check lands",
  color: "#2FC274",
  body: "metal",
  size: 0.6,
  simple: "badge-check",
  line: `<g data-part="face1"><path class="s" d="M30.51 8.29 A8 8 0 0 1 39.71 17.49 A8 8 0 0 1 39.71 30.51 A8 8 0 0 1 30.51 39.71 A8 8 0 0 1 17.49 39.71 A8 8 0 0 1 8.29 30.51 A8 8 0 0 1 8.29 17.49 A8 8 0 0 1 17.49 8.29 A8 8 0 0 1 30.51 8.29 Z"/><g data-part="mark"><path d="M16.5 24.5 L22 30 L32 19"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M30.51 8.29 A8 8 0 0 1 39.71 17.49 A8 8 0 0 1 39.71 30.51 A8 8 0 0 1 30.51 39.71 A8 8 0 0 1 17.49 39.71 A8 8 0 0 1 8.29 30.51 A8 8 0 0 1 8.29 17.49 A8 8 0 0 1 17.49 8.29 A8 8 0 0 1 30.51 8.29 Z"/><g data-part="mark"><path class="ko i" d="M16.5 24.5 L22 30 L32 19"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M30.51 8.29 A8 8 0 0 1 39.71 17.49 A8 8 0 0 1 39.71 30.51 A8 8 0 0 1 30.51 39.71 A8 8 0 0 1 17.49 39.71 A8 8 0 0 1 8.29 30.51 A8 8 0 0 1 8.29 17.49 A8 8 0 0 1 17.49 8.29 A8 8 0 0 1 30.51 8.29 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16.5 24.5 L22 30 L32 19" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};

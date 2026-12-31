// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-circle-simple",
  label: "Tag circle simple",
  group: "Things on a circle",
  story: "Button swells, tag swings",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "tag-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z"/><path class="s ac" d="M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z"/><path class="ko i" d="M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z" fill="none" stroke="#fff"/><path d="M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150}],
};

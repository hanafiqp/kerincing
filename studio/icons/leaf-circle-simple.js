// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "leaf-circle-simple",
  label: "Leaf circle simple",
  group: "Things on a circle",
  story: "Button swells, leaf flutters",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "leaf-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z"/><path d="M20.65 28.09 L16.56 32.18 M26.6 21.21 L21.58 26.6"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z"/><path class="ko i" d="M20.65 28.09 L16.56 32.18"/><path class="ko i" d="M26.6 21.21 L21.58 26.6"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M32 16 C33.11 25.49 29.58 31.44 22.88 31.44 A6.7 6.7 0 0 1 17.3 24.74 C17.3 18.42 23.63 15.63 32 16 Z" fill="none" stroke="#fff"/><path d="M20.65 28.09 L16.56 32.18" fill="none" stroke="#fff"/><path d="M26.6 21.21 L21.58 26.6" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "redo-circle-simple",
  label: "Redo circle simple",
  group: "Signs on a circle",
  story: "Button swells, arrow swings on",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "redo-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M31.25 21.77 L21.77 21.77 L21.17 21.81 L19.73 22.29 L18.54 23.24 L17.76 24.55 L17.49 26.05 L17.76 27.54 L18.54 28.85 L19.73 29.81 L21.17 30.28 L21.77 30.32 L26.6 30.32 M26.98 17.49 L31.25 21.77 L26.98 26.05"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M31.25 21.77 L21.77 21.77 L21.17 21.81 L19.73 22.29 L18.54 23.24 L17.76 24.55 L17.49 26.05 L17.76 27.54 L18.54 28.85 L19.73 29.81 L21.17 30.28 L21.77 30.32 L26.6 30.32"/><path class="ko i" d="M26.98 17.49 L31.25 21.77 L26.98 26.05"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M31.25 21.77 L21.77 21.77 L21.17 21.81 L19.73 22.29 L18.54 23.24 L17.76 24.55 L17.49 26.05 L17.76 27.54 L18.54 28.85 L19.73 29.81 L21.17 30.28 L21.77 30.32 L26.6 30.32" fill="none" stroke="#fff"/><path d="M26.98 17.49 L31.25 21.77 L26.98 26.05" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "loop", delay: 150}],
};

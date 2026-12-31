// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "undo-circle-simple",
  label: "Undo circle simple",
  group: "Signs on a circle",
  story: "Button swells, arrow swings back",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "undo-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.75 21.77 L26.23 21.77 L26.83 21.81 L28.27 22.29 L29.46 23.24 L30.24 24.55 L30.51 26.05 L30.24 27.54 L29.46 28.85 L28.27 29.81 L26.83 30.28 L26.23 30.32 L21.4 30.32 M21.02 17.49 L16.75 21.77 L21.02 26.05"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.75 21.77 L26.23 21.77 L26.83 21.81 L28.27 22.29 L29.46 23.24 L30.24 24.55 L30.51 26.05 L30.24 27.54 L29.46 28.85 L28.27 29.81 L26.83 30.28 L26.23 30.32 L21.4 30.32"/><path class="ko i" d="M21.02 17.49 L16.75 21.77 L21.02 26.05"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M16.75 21.77 L26.23 21.77 L26.83 21.81 L28.27 22.29 L29.46 23.24 L30.24 24.55 L30.51 26.05 L30.24 27.54 L29.46 28.85 L28.27 29.81 L26.83 30.28 L26.23 30.32 L21.4 30.32" fill="none" stroke="#fff"/><path d="M21.02 17.49 L16.75 21.77 L21.02 26.05" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "loop", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-circle-simple",
  label: "Folder circle simple",
  group: "Things on a circle",
  story: "Button swells, folder hops",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "folder-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "tuck", delay: 150}],
};

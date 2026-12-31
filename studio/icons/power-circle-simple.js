// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "power-circle-simple",
  label: "Power circle simple",
  group: "Basic circles",
  story: "Button swells, power hums on",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "power-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M29.06 19.43 L30.36 20.97 L31.22 22.8 L31.56 24.79 L31.36 26.79 L30.63 28.68 L29.44 30.3 L27.86 31.55 L26 32.34 L24 32.61 L22 32.34 L20.14 31.55 L18.56 30.3 L17.37 28.68 L16.64 26.79 L16.44 24.79 L16.78 22.8 L17.64 20.97 L18.94 19.43 M24 14.76 L24 22.74"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M29.06 19.43 L30.36 20.97 L31.22 22.8 L31.56 24.79 L31.36 26.79 L30.63 28.68 L29.44 30.3 L27.86 31.55 L26 32.34 L24 32.61 L22 32.34 L20.14 31.55 L18.56 30.3 L17.37 28.68 L16.64 26.79 L16.44 24.79 L16.78 22.8 L17.64 20.97 L18.94 19.43"/><path class="ko i" d="M24 14.76 L24 22.74"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M29.06 19.43 L30.36 20.97 L31.22 22.8 L31.56 24.79 L31.36 26.79 L30.63 28.68 L29.44 30.3 L27.86 31.55 L26 32.34 L24 32.61 L22 32.34 L20.14 31.55 L18.56 30.3 L17.37 28.68 L16.64 26.79 L16.44 24.79 L16.78 22.8 L17.64 20.97 L18.94 19.43" fill="none" stroke="#fff"/><path d="M24 14.76 L24 22.74" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "press", depth: 1.8, sfx: "on", delay: 150}],
};

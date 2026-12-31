// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dollar-circle-simple",
  label: "Dollar circle simple",
  group: "Basic circles",
  story: "Button swells, dollar chimes",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "dollar-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M27.65 18.49 L26.64 17.12 L25.15 16.3 L23.46 16.16 L21.86 16.75 L20.65 17.94 L20.05 19.53 L20.17 21.23 L20.98 22.72 L22.34 23.74 L24 24.11 L25.7 24.27 L27.1 25.31 L27.93 26.85 L28.05 28.59 L27.43 30.22 L26.19 31.45 L24.56 32.05 L22.82 31.91 L21.29 31.06 L20.26 29.66 M24 13.5 L24 15.6 M24 32.4 L24 34.5"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M27.65 18.49 L26.64 17.12 L25.15 16.3 L23.46 16.16 L21.86 16.75 L20.65 17.94 L20.05 19.53 L20.17 21.23 L20.98 22.72 L22.34 23.74 L24 24.11 L25.7 24.27 L27.1 25.31 L27.93 26.85 L28.05 28.59 L27.43 30.22 L26.19 31.45 L24.56 32.05 L22.82 31.91 L21.29 31.06 L20.26 29.66"/><path class="ko i" d="M24 13.5 L24 15.6"/><path class="ko i" d="M24 32.4 L24 34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M27.65 18.49 L26.64 17.12 L25.15 16.3 L23.46 16.16 L21.86 16.75 L20.65 17.94 L20.05 19.53 L20.17 21.23 L20.98 22.72 L22.34 23.74 L24 24.11 L25.7 24.27 L27.1 25.31 L27.93 26.85 L28.05 28.59 L27.43 30.22 L26.19 31.45 L24.56 32.05 L22.82 31.91 L21.29 31.06 L20.26 29.66" fill="none" stroke="#fff"/><path d="M24 13.5 L24 15.6" fill="none" stroke="#fff"/><path d="M24 32.4 L24 34.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "coin", delay: 150, sfxAt: 0}],
};

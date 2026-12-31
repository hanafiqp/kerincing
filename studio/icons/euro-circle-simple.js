// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "euro-circle-simple",
  label: "Euro circle simple",
  group: "Basic circles",
  story: "Button swells, euro spins",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "euro-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M30.67 17.88 L28.8 16.8 L26.7 16.27 L24.54 16.35 L22.48 17.02 L20.69 18.23 L19.3 19.88 L18.42 21.86 L18.12 24 L18.42 26.14 L19.3 28.12 L20.69 29.77 L22.48 30.98 L24.54 31.65 L26.7 31.73 L28.8 31.2 L30.67 30.12 M14.97 21.48 L25.47 21.48 M14.97 26.52 L24.21 26.52"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M30.67 17.88 L28.8 16.8 L26.7 16.27 L24.54 16.35 L22.48 17.02 L20.69 18.23 L19.3 19.88 L18.42 21.86 L18.12 24 L18.42 26.14 L19.3 28.12 L20.69 29.77 L22.48 30.98 L24.54 31.65 L26.7 31.73 L28.8 31.2 L30.67 30.12"/><path class="ko i" d="M14.97 21.48 L25.47 21.48"/><path class="ko i" d="M14.97 26.52 L24.21 26.52"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M30.67 17.88 L28.8 16.8 L26.7 16.27 L24.54 16.35 L22.48 17.02 L20.69 18.23 L19.3 19.88 L18.42 21.86 L18.12 24 L18.42 26.14 L19.3 28.12 L20.69 29.77 L22.48 30.98 L24.54 31.65 L26.7 31.73 L28.8 31.2 L30.67 30.12" fill="none" stroke="#fff"/><path d="M14.97 21.48 L25.47 21.48" fill="none" stroke="#fff"/><path d="M14.97 26.52 L24.21 26.52" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 620, sfx: "coin", delay: 150, sfxAt: 0}],
};

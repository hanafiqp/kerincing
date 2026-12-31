// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rupiah-circle-simple",
  label: "Rupiah circle simple",
  group: "Signs on a circle",
  story: "Button swells, rupiah chimes",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "rupiah-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M32 25.67 L31.76 26.88 L31.07 27.91 L30.05 28.6 L28.84 28.84 L27.63 28.6 L26.6 27.91 L25.91 26.88 L25.67 25.67 L25.91 24.46 L26.6 23.44 L27.63 22.75 L28.84 22.51 L30.05 22.75 L31.07 23.44 L31.76 24.46 L32 25.67"/><path d="M16.56 29.95 L16.56 17.68 L19.16 17.68 L19.71 17.72 L20.88 18.18 L21.78 19.06 L22.26 20.21 L22.26 21.46 L21.78 22.62 L20.88 23.49 L19.71 23.95 L16.56 24 M18.98 24.37 L22.14 29.95 M25.86 32.93 L25.86 22.33"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.56 29.95 L16.56 17.68 L19.16 17.68 L19.71 17.72 L20.88 18.18 L21.78 19.06 L22.26 20.21 L22.26 21.46 L21.78 22.62 L20.88 23.49 L19.71 23.95 L16.56 24"/><path class="ko i" d="M18.98 24.37 L22.14 29.95"/><path class="ko i" d="M25.86 32.93 L25.86 22.33"/><path class="ko i" d="M32 25.67 L31.76 26.88 L31.07 27.91 L30.05 28.6 L28.84 28.84 L27.63 28.6 L26.6 27.91 L25.91 26.88 L25.67 25.67 L25.91 24.46 L26.6 23.44 L27.63 22.75 L28.84 22.51 L30.05 22.75 L31.07 23.44 L31.76 24.46 L32 25.67"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16.56 29.95 L16.56 17.68 L19.16 17.68 L19.71 17.72 L20.88 18.18 L21.78 19.06 L22.26 20.21 L22.26 21.46 L21.78 22.62 L20.88 23.49 L19.71 23.95 L16.56 24" fill="none" stroke="#fff"/><path d="M18.98 24.37 L22.14 29.95" fill="none" stroke="#fff"/><path d="M25.86 32.93 L25.86 22.33" fill="none" stroke="#fff"/><path d="M32 25.67 L31.76 26.88 L31.07 27.91 L30.05 28.6 L28.84 28.84 L27.63 28.6 L26.6 27.91 L25.91 26.88 L25.67 25.67 L25.91 24.46 L26.6 23.44 L27.63 22.75 L28.84 22.51 L30.05 22.75 L31.07 23.44 L31.76 24.46 L32 25.67" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "coin", delay: 150, sfxAt: 0}],
};

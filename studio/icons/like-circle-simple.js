// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "like-circle-simple",
  label: "Like circle simple",
  group: "Signs on a circle",
  story: "Button swells, thumb goes up",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "like-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/><path class="s ac" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/><path class="ko i" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z" fill="none" stroke="#fff"/><path d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "success", delay: 150}],
};

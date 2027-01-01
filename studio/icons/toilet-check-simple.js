// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-check-simple",
  label: "Toilet check simple",
  group: "Room & key actions",
  story: "Cistern fills, check lands",
  color: "#7A86E0",
  accent: "#2FC274",
  body: "ceramic",
  size: 1.8,
  simple: "toilet-check",
  line: `<g data-part="base"><path class="s n" d="M23.13 38.12 L12.2 38.12 L13.52 31.96 L12.19 30.85 L11.33 29.9 L10.58 28.84 L9.95 27.67 L9.29 25.95 L8.96 24.54 L8.75 23.02 L8.68 21.4 L35.96 21.4 L35.82 23.45 L35.42 25.3 L34.77 26.96 L34.35 27.71 L33.62 28.74 L32.77 29.65 L31.44 30.67 L30.64 30.73 L29.51 30.62 L28.96 30.64 L28.41 30.7 L27.37 30.98 L25.94 31.7 L25.12 32.36 L24.1 33.58 L23.69 34.53 L23.22 36.03 L23.1 37.07 L23.23 37.59 Z"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path d="M35.96 21.4 L35.88 22.95 L35.66 24.4 L35.28 25.73 L34.77 26.96 L34.12 28.07 L33.35 29.06 L32.45 29.93 L31.26 30.78 M23.13 38.12 L12.2 38.12 L13.52 31.96 L12.33 30.98 L11.43 30.02 L10.53 28.76 L9.9 27.57 L9.32 26.03 L8.97 24.6 L8.75 23.05 L8.68 21.4 L18.36 21.4"/><path d="M18.36 21.4 H35.96"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36"/><path class="i" d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path class="i" d="M18.36 21.4 H35.96"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36" fill="#7A86E0" stroke="#7A86E0"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4" fill="none" stroke="#7A86E0"/><path d="M18.36 21.4 H35.96" fill="none" stroke="#7A86E0"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

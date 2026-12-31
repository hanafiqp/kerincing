// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "suitcase-check-simple",
  label: "Suitcase check simple",
  group: "Flights & bags",
  story: "Case lands on its feet, check lands",
  color: "#FF8A3D",
  accent: "#2FC274",
  body: "leather",
  size: 1.2,
  simple: "suitcase-check",
  line: `<g data-part="base"><path class="s n" d="M23 36.36 L9.5 36.34 L8.52 36.17 L7.58 35.82 L6.72 35.33 L5.96 34.68 L5.31 33.92 L4.82 33.06 L4.47 32.12 L4.3 31.14 L4.28 19.2 L4.37 18.21 L4.62 17.24 L5.31 15.92 L6.32 14.82 L7.58 14.02 L8.52 13.67 L9.5 13.5 L32.5 13.5 L33.48 13.67 L34.42 14.02 L35.28 14.51 L36.04 15.16 L36.69 15.92 L37.18 16.78 L37.53 17.72 L37.7 18.7 L37.72 28.15 L37.05 29.27 L34.81 31.83 L34.35 32.46 L33.96 32.44 L33.06 31.71 L32.11 31.17 L31.21 30.88 L30.25 30.7 L29.25 30.62 L28.37 30.76 L26.58 31.33 L25.79 31.8 L25.11 32.39 L24.55 33.08 L23.57 34.62 L23.36 35.48 Z"/><path d="M23 36.36 L10 36.36 L9.25 36.31 L8.52 36.17 L8.04 36.02 L7.58 35.82 L6.93 35.46 L6.32 35.02 L5.96 34.68 L5.31 33.92 L4.93 33.28 L4.62 32.6 L4.42 31.88 L4.3 31.14 L4.3 18.7 L4.42 17.96 L4.54 17.48 L4.82 16.78 L5.18 16.13 L5.62 15.52 L6.14 14.98 L6.72 14.51 L7.36 14.13 L8.04 13.82 L8.76 13.62 L9.5 13.5 L10 13.48 L32.25 13.49 L33.24 13.62 L33.72 13.74 L34.42 14.02 L34.86 14.25 L35.48 14.66 L36.04 15.16 L36.38 15.52 L36.82 16.13 L37.18 16.78 L37.46 17.48 L37.58 17.96 L37.67 18.45 L37.72 19.2 L37.72 28.4"/><path d="M13.08 13.48 L13.08 36.36 M28.92 13.48 L28.92 30.39"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z"/><path class="i" d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/><path class="ko i" d="M13.08 13.48 v22.88"/><path class="ko i" d="M28.92 13.48 v22.88"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48" fill="none" stroke="#FF8A3D"/><path d="M13.08 13.48 v22.88" fill="none" stroke="#fff"/><path d="M28.92 13.48 v22.88" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

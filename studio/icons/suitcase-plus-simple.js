// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "suitcase-plus-simple",
  label: "Suitcase plus simple",
  group: "Flights & bags",
  story: "Case lands on its feet, plus spins in",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "leather",
  size: 1.2,
  simple: "suitcase-plus",
  line: `<g data-part="base"><path class="s n" d="M23 36.36 L9.5 36.34 L8.52 36.17 L7.58 35.82 L6.72 35.33 L5.96 34.68 L5.31 33.92 L4.82 33.06 L4.47 32.12 L4.3 31.14 L4.28 19.2 L4.47 17.72 L5.05 16.34 L5.62 15.52 L6.32 14.82 L7.58 14.02 L8.52 13.67 L9.5 13.5 L32.5 13.5 L33.48 13.67 L34.42 14.02 L35.28 14.51 L36.04 15.16 L36.69 15.92 L37.18 16.78 L37.63 18.21 L37.72 19.2 L37.72 23.18 L35.08 23.28 L34.25 23.6 L32.69 24.39 L31.42 25.63 L30.57 27.24 L30.27 28.05 L30.11 29.88 L29.47 30.11 L27.7 30.41 L26.8 30.7 L25.39 31.71 L24.72 32.32 L24.18 33.03 L23.43 34.63 L23.24 35.48 Z"/><path d="M23 36.36 L10 36.36 L9.25 36.31 L8.28 36.1 L7.58 35.82 L7.14 35.59 L6.32 35.02 L5.78 34.5 L5.46 34.12 L5.05 33.5 L4.72 32.83 L4.42 31.88 L4.3 31.14 L4.29 18.95 L4.33 18.45 L4.47 17.72 L4.82 16.78 L5.18 16.13 L5.46 15.72 L6.14 14.98 L6.93 14.38 L7.81 13.92 L8.76 13.62 L9.75 13.49 L32 13.48 L32.75 13.53 L33.48 13.67 L34.19 13.92 L34.64 14.13 L35.28 14.51 L35.68 14.82 L36.04 15.16 L36.54 15.72 L36.82 16.13 L37.18 16.78 L37.53 17.72 L37.7 18.7 L37.72 23.18"/><path d="M13.08 13.48 L13.08 36.36 M28.92 13.48 L28.92 29.89"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z"/><path class="i" d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/><path class="ko i" d="M13.08 13.48 v22.88"/><path class="ko i" d="M28.92 13.48 v22.88"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48" fill="none" stroke="#FF8A3D"/><path d="M13.08 13.48 v22.88" fill="none" stroke="#fff"/><path d="M28.92 13.48 v22.88" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

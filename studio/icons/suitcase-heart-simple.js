// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "suitcase-heart-simple",
  label: "Suitcase heart simple",
  group: "Flights & bags",
  story: "Case lands on its feet, heart beats",
  color: "#FF8A3D",
  accent: "#FF5C93",
  body: "leather",
  size: 1.2,
  simple: "suitcase-heart",
  line: `<g data-part="base"><path class="s n" d="M23 36.36 L9.5 36.34 L8.52 36.17 L7.58 35.82 L6.72 35.33 L5.96 34.68 L5.31 33.92 L4.82 33.06 L4.47 32.12 L4.3 31.14 L4.3 18.7 L4.47 17.72 L4.82 16.78 L5.31 15.92 L5.96 15.16 L6.72 14.51 L7.58 14.02 L8.52 13.67 L9.5 13.5 L32.5 13.5 L33.48 13.67 L34.42 14.02 L35.68 14.82 L36.38 15.52 L36.95 16.34 L37.38 17.24 L37.63 18.21 L37.72 19.2 L37.72 24.67 L36.89 25.23 L36.11 25.23 L34.48 24.88 L31.95 25.02 L30.27 25.42 L29.47 25.75 L27.91 26.57 L27.17 27.05 L25.84 28.24 L25.27 28.93 L24.75 29.65 L23.93 31.23 L23.32 32.89 L23.15 33.76 L23.07 35.51 Z"/><path d="M23 36.36 L10 36.36 L9.25 36.31 L8.28 36.1 L7.58 35.82 L7.14 35.59 L6.32 35.02 L5.78 34.5 L5.46 34.12 L5.05 33.5 L4.72 32.83 L4.42 31.88 L4.3 31.14 L4.29 18.95 L4.33 18.45 L4.47 17.72 L4.72 17.01 L4.93 16.56 L5.18 16.13 L5.62 15.52 L5.96 15.16 L6.52 14.66 L7.14 14.25 L8.04 13.82 L8.76 13.62 L9.75 13.49 L32 13.48 L32.99 13.57 L33.72 13.74 L34.42 14.02 L34.86 14.25 L35.48 14.66 L36.04 15.16 L36.38 15.52 L36.82 16.13 L37.18 16.78 L37.38 17.24 L37.63 18.21 L37.71 18.95 L37.72 24.92"/><path d="M13.08 13.48 L13.08 36.36 M28.92 13.48 L28.92 25.91"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z"/><path class="i" d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48"/><path class="ko i" d="M13.08 13.48 v22.88"/><path class="ko i" d="M28.92 13.48 v22.88"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 13.48 H32 A5.72 5.72 0 0 1 37.72 19.2 V30.64 A5.72 5.72 0 0 1 32 36.36 H10 A5.72 5.72 0 0 1 4.28 30.64 V19.2 A5.72 5.72 0 0 1 10 13.48 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M14.84 13.48 v-3.08 A3.96 3.96 0 0 1 18.8 6.44 h4.4 a3.96 3.96 0 0 1 3.96 3.96 V13.48" fill="none" stroke="#FF8A3D"/><path d="M13.08 13.48 v22.88" fill="none" stroke="#fff"/><path d="M28.92 13.48 v22.88" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-arrow-up-simple",
  label: "Image arrow up simple",
  group: "Basic documents",
  story: "Sun hops, arrow darts",
  color: "#3F9BFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "image-arrow-up",
  line: `<path class="s n" d="M23.73 35.48 L11.32 35.48 L10.36 35.4 L9.42 35.18 L8.1 34.57 L7.32 34 L6.34 32.94 L5.83 32.12 L5.46 31.22 L5.24 30.28 L5.16 29.32 L5.18 13 L5.46 11.58 L6.07 10.26 L6.64 9.48 L7.32 8.8 L8.52 7.99 L9.88 7.49 L11.32 7.32 L31.16 7.34 L32.58 7.62 L33.48 7.99 L34.68 8.8 L35.66 9.86 L36.17 10.68 L36.54 11.58 L36.82 13 L36.84 22.88 L36.02 23.16 L34.43 23.51 L33.69 23.85 L32.97 24.24 L31.74 25.3 L26.16 30.86 L25.16 31.98 L24.8 32.63 L24.3 34.04 L24.16 34.77 Z"/><g data-part="sun"><path class="s lt" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path d="M23.98 35.48 L11.32 35.48 L10.33 35.4 L9.14 35.08 L8.03 34.53 L7.42 34.09 L6.88 33.59 L6.11 32.61 L5.75 31.96 L5.4 31.03 L5.24 30.31 L5.16 29.57 L5.16 13.23 L5.28 12.25 L5.65 11.07 L6.25 9.98 L7.05 9.04 L7.82 8.41 L8.91 7.81 L10.09 7.44 L11.07 7.32 L30.93 7.32 L32.15 7.5 L33.32 7.91 L34.38 8.56 L34.95 9.04 L35.45 9.58 L36.13 10.62 L36.44 11.3 L36.66 12.01 L36.8 12.74 L36.84 13.48 L36.84 22.88"/><path d="M6.48 31.52 L14.84 23.6 L21 28.88 L28.48 20.96 L32.22 24.5"/><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<path class="b" d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z"/><g data-part="sun"><path class="ko i" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path class="ko i" d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="sun"><path d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z" fill="none" stroke="#fff"/></g><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92" fill="none" stroke="#fff"/><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};

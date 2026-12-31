// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-check-simple",
  label: "Image check simple",
  group: "Basic documents",
  story: "Sun hops, check lands",
  color: "#3F9BFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "image-check",
  line: `<path class="s n" d="M23.23 35.48 L11.32 35.48 L10.36 35.4 L9.42 35.18 L8.1 34.57 L7.32 34 L6.34 32.94 L5.83 32.12 L5.46 31.22 L5.24 30.28 L5.16 29.32 L5.16 13.48 L5.33 12.04 L5.63 11.12 L6.34 9.86 L6.96 9.12 L7.7 8.5 L8.52 7.99 L9.42 7.62 L10.84 7.34 L31.16 7.34 L32.58 7.62 L33.48 7.99 L34.68 8.8 L35.66 9.86 L36.17 10.68 L36.54 11.58 L36.82 13 L36.84 29.32 L36.4 30.05 L35.68 30.81 L34.64 32.11 L34.19 32.54 L32.7 31.47 L31.01 30.8 L30.15 30.66 L28.42 30.69 L26.87 31.22 L26.11 31.59 L25.45 32.08 L24.38 33.29 L23.9 33.97 L23.56 34.71 Z"/><g data-part="sun"><path class="s lt" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><path d="M23.23 35.48 L11.32 35.48 L10.09 35.36 L8.91 34.99 L8.24 34.65 L7.62 34.24 L6.71 33.4 L6.25 32.82 L5.87 32.18 L5.4 31.03 L5.24 30.31 L5.16 29.57 L5.16 13.48 L5.2 12.74 L5.34 12.01 L5.56 11.3 L5.87 10.62 L6.25 9.98 L6.71 9.4 L7.24 8.87 L7.82 8.41 L8.68 7.91 L9.85 7.5 L11.07 7.32 L30.93 7.32 L31.91 7.44 L32.86 7.72 L33.76 8.15 L34.38 8.56 L35.29 9.4 L36.01 10.4 L36.52 11.53 L36.8 12.74 L36.84 13.48 L36.84 29.32"/><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="sun"><path class="ko i" d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g><path class="ko i" d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.32 7.32 H30.68 A6.16 6.16 0 0 1 36.84 13.48 V29.32 A6.16 6.16 0 0 1 30.68 35.48 H11.32 A6.16 6.16 0 0 1 5.16 29.32 V13.48 A6.16 6.16 0 0 1 11.32 7.32 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="sun"><path d="M17.48 16.56 A2.64 2.64 0 0 1 14.84 19.2 A2.64 2.64 0 0 1 12.2 16.56 A2.64 2.64 0 0 1 14.84 13.92 A2.64 2.64 0 0 1 17.48 16.56 Z" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g><path d="M6.48 31.52 L14.84 23.6 l6.16 5.28 l7.48 -7.92 l8.36 7.92" fill="none" stroke="#fff"/></g></svg>`,
  parts: {sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

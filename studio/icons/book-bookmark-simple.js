// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-bookmark-simple",
  label: "Book bookmark simple",
  group: "Basic documents",
  story: "Cover lifts, ribbon drops",
  color: "#7C5CFF",
  accent: "#FF5263",
  body: "paper",
  size: 1.1,
  simple: "book-bookmark",
  line: `<g data-part="cover"><path class="s n" d="M24.4 28 L12.64 28 L11.24 28.21 L9.95 28.82 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.01 8.56 L8.62 7.27 L9.57 6.22 L10.79 5.49 L11.7 5.21 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 22.08 L33.76 22.26 L32.32 22.3 L31.28 22.21 L30.25 22.3 L28.77 22.69 L27.9 23.21 L27.06 23.78 L26.01 24.88 L25.31 26.27 L24.98 27.25 L24.92 27.81 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.9 8.99 L8.1 8.28 L8.29 7.83 L8.67 7.2 L9.13 6.63 L9.68 6.13 L10.08 5.85 L10.73 5.51 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 22 M24.78 28 L12.64 28 L11.91 28.06 L11.43 28.15 L10.51 28.49 L9.88 28.87 L9.31 29.33 L8.81 29.88 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.41 35.19 L8.81 35.8 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.43 37.53 L11.91 37.62 L12.64 37.68 L24.78 37.68"/></g><g data-part="mark"><path class="s ac" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap b" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/><g data-part="mark"><path class="i" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "tuck", delay: 150}],
};

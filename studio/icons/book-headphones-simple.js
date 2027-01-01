// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-headphones-simple",
  label: "Book headphones simple",
  group: "Reading & notes",
  story: "Cover lifts, beat nods",
  color: "#7C5CFF",
  accent: "#FF6FA5",
  body: "paper",
  size: 1.1,
  simple: "book-headphones",
  line: `<g data-part="cover"><path class="s n" d="M24.89 28 L12.64 28 L11.24 28.21 L9.95 28.82 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.17 8.11 L8.9 6.89 L9.57 6.22 L10.36 5.69 L11.7 5.21 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 22.57 L33.81 22.83 L32.17 23.28 L31.73 23.34 L31.33 23.5 L28.65 24.89 L26.63 26.54 L25.52 27.9 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.95 8.75 L8.19 8.05 L8.41 7.61 L8.81 7 L9.13 6.63 L9.68 6.13 L10.29 5.73 L10.96 5.42 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 22.5 M25.28 28 L12.64 28 L11.91 28.06 L11.43 28.15 L10.51 28.49 L9.88 28.87 L9.31 29.33 L8.81 29.88 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.29 34.97 L8.67 35.6 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.19 37.46 L11.91 37.62 L12.64 37.68 L22.3 37.68"/></g><g data-part="mark"><path class="liq" d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6 M32.6 38.8 V42.6 M40.4 38.8 V42.6"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap b" d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6 Z"/><path class="gap i" d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6"/><path class="gap i" d="M32.6 38.8 V42.6"/><path class="gap i" d="M40.4 38.8 V42.6"/><g data-part="mark"><path class="i" d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6"/><path class="i" d="M32.6 38.8 V42.6"/><path class="i" d="M40.4 38.8 V42.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M32.6 38.8 V42.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.4 38.8 V42.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.8 42.6 V36.6 A7.7 7.7 0 0 1 44.2 36.6 V42.6" fill="none" stroke="#FF6FA5"/><path d="M32.6 38.8 V42.6" fill="none" stroke="#FF6FA5"/><path d="M40.4 38.8 V42.6" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "music", delay: 150}],
};

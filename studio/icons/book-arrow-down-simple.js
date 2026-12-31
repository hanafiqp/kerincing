// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-arrow-down-simple",
  label: "Book arrow down simple",
  group: "Basic documents",
  story: "Cover lifts, arrow darts",
  color: "#7C5CFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 1.1,
  simple: "book-arrow-down",
  line: `<g data-part="cover"><path class="s n" d="M29.79 28 L12.64 28 L11.7 28.09 L10.36 28.57 L9.57 29.1 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.01 8.56 L8.62 7.27 L9.57 6.22 L10.79 5.49 L11.7 5.21 L12.64 5.12 L31.56 5.12 L32.46 5.28 L33.26 5.74 L33.58 6.06 L34.04 6.86 L34.2 7.76 L34.2 22.57 L34.02 23.18 L33.76 23.24 L33.03 23.72 L32.78 23.79 L32.33 24.15 L32.15 24.42 L31.55 24.99 L30.76 26.17 L30.34 27.26 L30.22 27.84 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.95 8.75 L8.19 8.05 L8.41 7.61 L8.81 7 L9.13 6.63 L9.68 6.13 L10.29 5.73 L10.96 5.42 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 23 M29.99 28 L12.64 28 L11.67 28.1 L10.96 28.3 L10.29 28.61 L9.49 29.17 L8.97 29.69 L8.41 30.49 L8.1 31.16 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.29 34.97 L8.67 35.6 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.19 37.46 L11.91 37.62 L12.64 37.68 L24.04 37.68"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-question-simple",
  label: "Book question simple",
  group: "Reading & notes",
  story: "Cover lifts, question tilts",
  color: "#7C5CFF",
  accent: "#FFC83D",
  body: "paper",
  size: 1.1,
  simple: "book-question",
  line: `<g data-part="cover"><path class="s n" d="M25.87 28 L12.64 28 L11.24 28.21 L9.95 28.82 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.17 8.11 L8.9 6.89 L9.95 5.94 L11.24 5.33 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 20.6 L33.3 20.99 L31.94 21.45 L30.72 22.21 L29.25 23.37 L28.27 24.34 L27.47 25.45 L27.03 26.24 L26.34 27.86 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.9 8.99 L8.1 8.28 L8.29 7.83 L8.67 7.2 L9.13 6.63 L9.49 6.29 L10.08 5.85 L10.51 5.61 L11.19 5.34 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.95 5.52 L33.34 5.81 L33.8 6.37 L34.02 6.81 L34.19 7.52 L34.2 20.5 M26.27 28 L12.64 28 L11.91 28.06 L11.43 28.15 L10.51 28.49 L9.88 28.87 L9.31 29.33 L8.81 29.88 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.41 35.19 L8.81 35.8 L9.31 36.35 L10.08 36.95 L10.73 37.29 L11.67 37.58 L12.64 37.68 L29.99 37.68"/></g><g data-part="mark"><path class="liq" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt ac" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.6" r="2.3" fill="#FFC83D"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};

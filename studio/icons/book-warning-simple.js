// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-warning-simple",
  label: "Book warning simple",
  group: "Reading actions",
  story: "Page turns, warning wobbles",
  color: "#7C5CFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "book-warning",
  line: `<g data-part="base"><path class="s n" d="M29.79 28 L12.64 28 L11.7 28.09 L10.36 28.57 L9.57 29.1 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.01 8.56 L8.37 7.68 L8.9 6.89 L9.57 6.22 L10.36 5.69 L11.24 5.33 L12.64 5.12 L31.56 5.12 L32.46 5.28 L33.26 5.74 L33.58 6.06 L34.04 6.86 L34.2 7.76 L34.2 22.08 L33.95 22.37 L32.92 23 L31.97 23.7 L31.18 24.64 L30.37 26.38 L30.13 27.72 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.9 8.99 L8.1 8.28 L8.29 7.83 L8.67 7.2 L9.13 6.63 L9.68 6.13 L10.08 5.85 L10.73 5.51 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 22 M29.99 28 L12.64 28 L11.67 28.1 L10.96 28.3 L10.29 28.61 L9.49 29.17 L8.97 29.69 L8.41 30.49 L8.1 31.16 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.41 35.19 L8.81 35.8 L9.31 36.35 L10.08 36.95 L10.73 37.29 L11.67 37.58 L12.64 37.68 L29.49 37.68"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-clock-simple",
  label: "Book clock simple",
  group: "Reading & notes",
  story: "Cover lifts, hands tick",
  color: "#7C5CFF",
  accent: "#FFC83D",
  body: "paper",
  size: 1.1,
  simple: "book-clock",
  line: `<g data-part="cover"><path class="s n" d="M20.97 28 L12.64 28 L11.7 28.09 L10.79 28.37 L9.57 29.1 L8.62 30.15 L8.01 31.44 L7.8 32.84 L7.82 9.49 L8.01 8.56 L8.62 7.27 L9.22 6.54 L9.95 5.94 L11.24 5.33 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 19.61 L31.65 20.07 L30.4 20.41 L28.59 21.11 L26.89 22.03 L25.31 23.16 L23.89 24.48 L22.65 25.96 L21.61 27.6 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.9 8.99 L8.1 8.28 L8.29 7.83 L8.67 7.2 L9.13 6.63 L9.49 6.29 L10.08 5.85 L10.51 5.61 L11.19 5.34 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.95 5.52 L33.34 5.81 L33.8 6.37 L34.02 6.81 L34.19 7.52 L34.2 19.5 M21.07 28 L12.39 28.01 L11.67 28.1 L10.96 28.3 L10.29 28.61 L9.68 29.01 L9.13 29.51 L8.67 30.08 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.19 34.75 L8.53 35.4 L8.97 35.99 L9.49 36.51 L10.08 36.95 L10.73 37.29 L11.67 37.58 L12.39 37.67 L19.83 37.68"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#FFC83D"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {cover: null, mark: null, hands: "mark"},
  motion: [{verb: "open", part: "cover", hinge: [7.8, 21.4], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

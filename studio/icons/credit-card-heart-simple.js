// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-heart-simple",
  label: "Credit card heart simple",
  group: "Card & cash",
  story: "Card swipes, heart beats",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-heart",
  line: `<g data-part="base"><path class="s n" d="M23 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.02 29 L4 13.5 L4.18 12.03 L4.51 11.09 L4.98 10.22 L5.59 9.44 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35.5 7.52 L36.47 7.68 L37.86 8.22 L38.69 8.77 L39.41 9.44 L40.02 10.22 L40.49 11.09 L40.82 12.03 L40.98 13 L41 24.5 L39.94 24.88 L38.15 24.93 L36.45 25.32 L35.6 25.05 L34.74 24.94 L32.95 24.91 L32.04 24.99 L30.26 25.43 L28.57 26.21 L26.98 27.22 L25.6 28.52 L25.02 29.27 L24.48 30.05 L23.67 31.77 L23.2 33.59 Z"/><path d="M23 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.82 34.09 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.59 32.56 L5.12 31.99 L4.85 31.57 L4.51 30.91 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.98 10.22 L5.42 9.62 L5.94 9.09 L6.51 8.62 L7.14 8.22 L7.82 7.91 L8.53 7.68 L9.26 7.55 L10 7.5 L35.25 7.51 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.64 8.11 L38.28 8.48 L38.88 8.92 L39.24 9.26 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.87 12.27 L40.98 13 L41 13.5 L41 24.75"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

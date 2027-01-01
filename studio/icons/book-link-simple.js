// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-link-simple",
  label: "Book link simple",
  group: "Reading actions",
  story: "Page turns, links pull tight",
  color: "#7C5CFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "book-link",
  line: `<g data-part="base"><path class="s n" d="M29.79 28 L12.64 28 L11.7 28.09 L10.36 28.57 L9.57 29.1 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.8 9.96 L7.89 9.02 L8.17 8.11 L8.62 7.27 L9.57 6.22 L10.79 5.49 L12.17 5.14 L31.56 5.12 L32.46 5.28 L33.26 5.74 L33.58 6.06 L34.04 6.86 L34.2 7.76 L34.2 23.56 L34.05 24.14 L32.99 24.92 L31.73 26.15 L31.52 26.24 L30.26 27.56 L30.04 27.97 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.95 8.75 L8.19 8.05 L8.41 7.61 L8.81 7 L9.31 6.45 L9.88 5.99 L10.51 5.61 L11.19 5.34 L11.91 5.18 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 24 M29.74 28 L12.64 28 L11.67 28.1 L10.96 28.3 L10.29 28.61 L9.49 29.17 L8.97 29.69 L8.41 30.49 L8.1 31.16 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.29 34.97 L8.67 35.6 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.19 37.46 L11.91 37.62 L12.64 37.68 L22.55 37.68"/></g><g data-part="mark"><path class="liq" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8 M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="gap i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/><g data-part="mark"><path class="i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#2FC274"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "rustle", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-tag-simple",
  label: "Book tag simple",
  group: "Reading actions",
  story: "Page turns, tag swings",
  color: "#7C5CFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "book-tag",
  line: `<g data-part="base"><path class="s n" d="M22.44 28 L12.64 28 L11.24 28.21 L9.95 28.82 L8.9 29.77 L8.17 30.99 L7.89 31.9 L7.8 32.84 L7.82 9.49 L8.01 8.56 L8.37 7.68 L9.22 6.54 L9.95 5.94 L10.79 5.49 L11.7 5.21 L12.64 5.12 L31.56 5.12 L32.46 5.28 L32.88 5.47 L33.26 5.74 L33.85 6.44 L34.04 6.86 L34.2 7.76 L34.2 22.57 L33.23 22.69 L28.73 22.61 L26.42 23.19 L25.4 23.77 L24.48 24.49 L23.75 25.41 L23.18 26.43 L22.84 27.59 Z"/><path d="M7.8 32.84 L7.82 9.47 L7.95 8.75 L8.19 8.05 L8.41 7.61 L8.81 7 L9.13 6.63 L9.68 6.13 L10.29 5.73 L10.96 5.42 L11.67 5.22 L12.64 5.12 L31.56 5.12 L32.28 5.22 L32.74 5.4 L33.15 5.65 L33.51 5.98 L33.92 6.58 L34.1 7.04 L34.19 7.52 L34.2 22.5 M22.55 28 L12.64 28 L11.91 28.06 L11.19 28.22 L10.51 28.49 L9.88 28.87 L9.31 29.33 L8.81 29.88 L8.29 30.71 L8.02 31.39 L7.86 32.11 L7.8 32.84 M7.8 32.84 L7.86 33.57 L8.02 34.29 L8.29 34.97 L8.67 35.6 L9.31 36.35 L9.88 36.81 L10.51 37.19 L11.19 37.46 L11.91 37.62 L12.64 37.68 L22.55 37.68"/></g><g data-part="mark"><path class="s ac" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><circle class="pt" cx="34" cy="34" r="1.9"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84"/><path class="i" d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28"/></g><path class="gap b" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><path class="gap b" d="M35.9 34 A1.9 1.9 0 0 1 34 35.9 A1.9 1.9 0 0 1 32.1 34 A1.9 1.9 0 0 1 34 32.1 A1.9 1.9 0 0 1 35.9 34 Z"/><g data-part="mark"><path class="i" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><circle class="pt" cx="34" cy="34" r="1.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 32.84 V9.96 A4.84 4.84 0 0 1 12.64 5.12 H31.56 A2.64 2.64 0 0 1 34.2 7.76 V28 H12.64 A4.84 4.84 0 0 0 7.8 32.84" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M7.8 32.84 A4.84 4.84 0 0 0 12.64 37.68 H34.2 V28" fill="none" stroke="#7C5CFF"/></g><path d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.9 34 A1.9 1.9 0 0 1 34 35.9 A1.9 1.9 0 0 1 32.1 34 A1.9 1.9 0 0 1 34 32.1 A1.9 1.9 0 0 1 35.9 34 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z" fill="none" stroke="#2FC274"/><circle cx="34" cy="34" r="1.9" fill="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "rustle", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150}],
};

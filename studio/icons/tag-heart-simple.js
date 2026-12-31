// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-heart-simple",
  label: "Tag heart simple",
  group: "Goals & flags",
  story: "Tag swings, heart beats",
  color: "#FFB020",
  accent: "#FF5C93",
  body: "paper",
  size: 0.5,
  simple: "tag-heart",
  line: `<g data-part="base"><path class="s n" d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.61 36.68 L6.48 23.6 L5.86 22.84 L5.42 21.96 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.19 8.62 L5.43 7.73 L5.89 6.94 L6.54 6.29 L7.33 5.83 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.79 20.83 L37.11 21.75 L37.22 22.72 L37.19 23.21 L36.98 24.16 L36.56 25.03 L35.77 25.14 L34.14 24.94 L32.44 24.96 L31.58 25.05 L30.76 25.29 L29.1 25.86 L28.31 26.26 L26.88 27.31 L25.59 28.53 L24.53 29.98 L23.76 31.58 L23.5 32.43 L23.29 33.29 L23.05 35.02 L23.13 36.75 Z"/><path d="M23.05 37.56 L22.08 37.61 L21.12 37.45 L20.22 37.08 L19.42 36.53 L6.48 23.6 L6 23.04 L5.73 22.63 L5.35 21.73 L5.17 20.77 L5.16 9.08 L5.23 8.36 L5.45 7.68 L5.8 7.05 L6.28 6.51 L6.85 6.07 L7.5 5.76 L8.2 5.59 L8.68 5.56 L20.37 5.57 L21.33 5.75 L21.79 5.92 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.28 20.01 L36.68 20.62 L36.98 21.28 L37.11 21.75 L37.21 22.48 L37.19 23.21 L37.05 23.92 L36.79 24.61 L36.56 25.03"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

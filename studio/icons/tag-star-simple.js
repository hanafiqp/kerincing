// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-star-simple",
  label: "Tag star simple",
  group: "Goals & flags",
  story: "Tag swings, star twirls",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "tag-star",
  line: `<g data-part="base"><path class="s n" d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.24 36.36 L6.48 23.6 L6.15 23.24 L5.62 22.41 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.28 8.17 L5.63 7.32 L5.89 6.94 L6.19 6.59 L6.92 6.03 L7.77 5.68 L8.68 5.56 L20.12 5.56 L21.09 5.68 L22.01 6.02 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.98 21.28 L37.19 22.23 L35.27 22.35 L33.46 23.04 L32.65 23.57 L31.28 24.94 L29.96 27.45 L29.37 27.92 L27.47 28.24 L25.46 28.88 L24.63 29.46 L23.92 30.15 L23.25 30.92 L22.72 31.78 L22.45 32.73 L22.23 33.7 L22.19 34.7 L22.21 35.68 L22.5 36.66 Z"/><path d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.42 36.53 L6.48 23.6 L6 23.04 L5.73 22.63 L5.35 21.73 L5.17 20.77 L5.16 9.08 L5.19 8.6 L5.36 7.9 L5.67 7.25 L6.11 6.68 L6.65 6.2 L7.28 5.85 L7.96 5.63 L8.44 5.57 L20.12 5.56 L21.09 5.68 L22.01 6.02 L22.64 6.4 L23.2 6.88 L35.96 19.64 L36.43 20.2 L36.79 20.83 L37.05 21.52 L37.19 22.23"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

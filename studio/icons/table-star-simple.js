// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-star-simple",
  label: "Table star simple",
  group: "Chart actions",
  story: "Rows line up, star twirls",
  color: "#3B82F6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.6,
  simple: "table-star",
  line: `<g data-part="base"><path class="s n" d="M21.99 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L4.95 34.3 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.95 8.5 L5.57 7.73 L5.94 7.4 L6.34 7.11 L7.23 6.69 L7.7 6.55 L8.68 6.44 L33.81 6.47 L34.77 6.69 L35.66 7.11 L36.43 7.73 L37.05 8.5 L37.47 9.39 L37.61 9.86 L37.72 10.84 L37.72 22.14 L36.77 22.3 L35.84 22.32 L34.03 22.72 L32.44 23.74 L31.16 25.11 L29.95 27.59 L29.32 27.97 L27.46 28.26 L26.47 28.51 L24.66 29.41 L23.3 30.8 L22.49 32.55 L22.12 34.44 L22.23 35.41 Z"/><path d="M22.37 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L5.24 34.7 L4.83 34.09 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.29 10.59 L4.39 9.86 L4.72 8.93 L5.09 8.29 L5.75 7.56 L6.34 7.11 L7 6.77 L7.94 6.5 L8.68 6.44 L33.32 6.44 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.76 8.1 L37.17 8.71 L37.39 9.16 L37.66 10.1 L37.72 10.84 L37.72 22.27"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 L30.48 26.24"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

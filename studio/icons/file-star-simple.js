// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-star-simple",
  label: "File star simple",
  group: "File types & states",
  story: "Page lifts, star twirls",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-star",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L9.09 4.88 L7.83 5.63 L6.84 6.72 L6.22 8.05 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L25 41.5 L25.4 40.3 L23.73 38.75 L23.08 37.8 L22.61 36.75 L22.22 35.64 L22.11 34.5 L22.3 33.38 L22.57 32.28 L23.02 31.23 L23.73 30.32 L24.59 29.54 L25.57 28.9 L26.65 28.44 L27.81 28.17 L28.94 28.03 L29.86 27.78 L30.74 25.89 L31.32 24.92 L32.06 24.08 L32.92 23.39 L33.89 22.85 L34.93 22.49 Z"/><path d="M36 22 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.64 5.09 L8.02 5.48 L7.46 5.96 L7.13 6.33 L6.59 7.14 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.59 38.86 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.22 40.66 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L25.25 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

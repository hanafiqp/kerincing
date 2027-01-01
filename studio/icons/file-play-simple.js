// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-play-simple",
  label: "File play simple",
  group: "File types & states",
  story: "Page lifts, play pops",
  color: "#4D8BF5",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "file-play",
  line: `<g data-part="page"><path class="s n" d="M36 24 L36 15.5 L25 4.5 L10.51 4.52 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.59 7.14 L6.22 8.05 L6.02 9.01 L6.02 36.99 L6.38 38.41 L7.13 39.67 L7.83 40.37 L8.64 40.91 L10.02 41.4 L11 41.5 L25.5 41.5 L25.62 40.45 L25.67 38.56 L25.6 36.78 L25.69 35.01 L25.61 31.16 L25.66 28.92 L25.83 27.76 L26.78 25.7 L27.52 24.85 L28.39 24.14 L30.46 23.25 L31.56 23.02 L32.73 23.06 L33.89 23.3 L35.03 23.82 Z"/><path d="M36 24.25 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.59 38.86 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.22 40.66 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L25.5 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "play", delay: 150}],
};

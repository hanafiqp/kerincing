// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-link-simple",
  label: "File link simple",
  group: "File types & states",
  story: "Page lifts, links pull tight",
  color: "#4D8BF5",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "file-link",
  line: `<g data-part="page"><path class="s n" d="M36 23 L36 15.5 L25 4.5 L10.51 4.52 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.59 7.14 L6.1 8.52 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22.5 41.5 L22.6 38.15 L22.81 37.09 L23.57 35.11 L24.01 34.2 L25.25 32.61 L27.17 30.68 L27.79 30.11 L29.27 29.3 L30.07 27.82 L32.56 25.27 L33.31 24.62 L35.05 23.58 Z"/><path d="M36 23 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L8.02 5.48 L7.64 5.8 L6.98 6.52 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22.5 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8 M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="gap i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/><g data-part="mark"><path class="i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#2FC274"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};

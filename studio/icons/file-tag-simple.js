// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-tag-simple",
  label: "File tag simple",
  group: "File types & states",
  story: "Page lifts, tag swings",
  color: "#4D8BF5",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "file-tag",
  line: `<g data-part="page"><path class="s n" d="M36 22.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.02 9.01 L6.02 36.99 L6.22 37.95 L6.59 38.86 L7.13 39.67 L7.83 40.37 L9.09 41.12 L10.51 41.48 L24.5 41.5 L24.09 40.6 L23.47 39.71 L23.01 38.74 L22.72 37.71 L22.6 36.66 L22.67 35.59 L22.63 29.75 L22.69 28.4 L22.95 27.07 L23.49 25.87 L24.21 24.77 L25.21 23.93 L26.33 23.25 L27.6 22.84 L28.91 22.62 L34.94 22.65 Z"/><path d="M36 22.5 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.59 38.86 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.22 40.66 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L24.75 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><circle class="pt" cx="34" cy="34" r="1.9"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><path class="gap b" d="M35.9 34 A1.9 1.9 0 0 1 34 35.9 A1.9 1.9 0 0 1 32.1 34 A1.9 1.9 0 0 1 34 32.1 A1.9 1.9 0 0 1 35.9 34 Z"/><g data-part="mark"><path class="i" d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z"/><circle class="pt" cx="34" cy="34" r="1.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.9 34 A1.9 1.9 0 0 1 34 35.9 A1.9 1.9 0 0 1 32.1 34 A1.9 1.9 0 0 1 34 32.1 A1.9 1.9 0 0 1 35.9 34 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29 29 H36.6 L45 37.4 L37.4 45 L29 36.6 Z" fill="none" stroke="#2FC274"/><circle cx="34" cy="34" r="1.9" fill="#2FC274"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150}],
};

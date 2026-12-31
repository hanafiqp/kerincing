// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-globe-simple",
  label: "File globe simple",
  group: "File types & states",
  story: "Page lifts, globe turns",
  color: "#4D8BF5",
  accent: "#16B8C4",
  body: "paper",
  size: 0.9,
  simple: "file-globe",
  line: `<g data-part="page"><path class="s n" d="M36 21 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L9.09 4.88 L7.83 5.63 L6.84 6.72 L6.22 8.05 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22 41.5 L21.9 40.34 L21.49 38.12 L21.41 36.99 L21.5 34.74 L21.93 32.52 L22.27 31.44 L22.69 30.4 L23.75 28.4 L25.1 26.59 L25.88 25.77 L26.71 25.01 L28.53 23.67 L30.53 22.63 L31.58 22.22 L32.67 21.89 L34.89 21.49 Z"/><path d="M36 21.25 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.84 6.72 L6.48 7.36 L6.22 8.05 L6.05 8.77 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="s ac" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="gap b" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/><g data-part="mark"><path class="i" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="i" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z" fill="none" stroke="#16B8C4"/><path d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 400, sfx: "turn", delay: 150}],
};

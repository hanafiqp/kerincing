// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-bell-simple",
  label: "File bell simple",
  group: "File types & states",
  story: "Page lifts, bell rings",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-bell",
  line: `<g data-part="page"><path class="s n" d="M36 21.5 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L9.09 4.88 L7.83 5.63 L6.84 6.72 L6.22 8.05 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22 41.5 L22.24 40.27 L22.47 38.06 L22.9 37.01 L24.1 35.13 L24.45 34.25 L24.65 31.36 L24.9 30.4 L25.56 28.45 L26.62 26.64 L27.27 25.78 L28.05 25.04 L29.77 23.74 L30.72 23.19 L31.7 22.7 L32.76 22.38 L34.92 21.98 Z"/><path d="M36 21.75 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.84 6.72 L6.48 7.36 L6.22 8.05 L6.05 8.77 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22.25 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="liq" d="M35 45.2 H38"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="gap i" d="M35 45.2 H38"/><g data-part="mark"><path class="i" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="i" d="M35 45.2 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 45.2 H38" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="none" stroke="#FFC83D"/><path d="M35 45.2 H38" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};

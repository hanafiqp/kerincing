// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-mail-simple",
  label: "File mail simple",
  group: "File types & states",
  story: "Page lifts, letter hops",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-mail",
  line: `<g data-part="page"><path class="s n" d="M36 23.5 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.02 9.01 L6.02 36.99 L6.22 37.95 L6.59 38.86 L7.13 39.67 L7.83 40.37 L9.09 41.12 L10.51 41.48 L21.5 41.5 L21.68 39.14 L21.62 32.45 L21.7 31.27 L21.96 30.11 L22.41 29.02 L22.93 27.95 L23.62 26.98 L24.37 26.06 L26.34 24.7 L28.53 23.86 L29.69 23.66 L34.04 23.63 L35.04 23.68 Z"/><path d="M36 23.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.83 5.63 L7.13 6.33 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L21.5 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="gap i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/><g data-part="mark"><path class="i" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="none" stroke="#FFC83D"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150}],
};

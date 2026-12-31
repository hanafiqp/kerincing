// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-shield-simple",
  label: "File shield simple",
  group: "File types & states",
  story: "Page lifts, shield holds",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-shield",
  line: `<g data-part="page"><path class="s" d="M36 21.5 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.64 40.2 L8.02 40.52 L8.64 40.91 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L23.5 41.5"/><path d="M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/><g data-part="mark"><path class="i" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};

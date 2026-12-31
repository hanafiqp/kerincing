// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-question-simple",
  label: "File question simple",
  group: "File types & states",
  story: "Page lifts, question tilts",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-question",
  line: `<g data-part="page"><path class="s n" d="M36 20 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L8.64 5.09 L7.46 5.96 L6.59 7.14 L6.1 8.52 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.64 40.91 L10.02 41.4 L11 41.5 L28 41.5 L28.95 39.35 L29.49 38.47 L30.12 37.71 L29.24 37.27 L28.39 36.7 L27.59 35.98 L26.96 35.15 L26.4 34.21 L26.04 33.21 L25.87 32.16 L25.81 31.07 L26.1 28.83 L26.45 27.73 L26.85 26.56 L27.43 25.49 L29 23.52 L29.96 22.67 L31.05 21.98 L32.2 21.38 L33.44 20.97 L34.71 20.66 Z"/><path d="M36 20.25 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.98 6.52 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.05 37.23 L6.22 37.95 L6.48 38.64 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.43 40.79 L9.32 41.21 L10.02 41.4 L10.51 41.48 L28 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt ac" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.6" r="2.3" fill="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};

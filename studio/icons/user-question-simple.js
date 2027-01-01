// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-question-simple",
  label: "User question simple",
  group: "User roles",
  story: "Head turns, question tilts",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-question",
  line: `<path class="s n" d="M27.5 42 L4.5 42 L4.61 40.14 L5.05 37.98 L5.8 36.02 L6.84 34.28 L8.17 32.75 L9.1 31.93 L10.11 31.2 L12 30.17 L13.23 29.67 L14.55 29.25 L15.94 28.93 L17.39 28.69 L19.97 28.51 L22.6 28.58 L24.1 28.76 L25.53 29.02 L25.86 29.92 L25.82 31.76 L26.01 32.95 L26.33 34.06 L26.86 35.09 L27.59 36.01 L28.49 36.79 L30.1 37.6 L29.97 37.94 L29.57 38.38 L28.64 39.89 L28.21 41.04 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.32 37.13 L6.01 35.61 L6.77 34.38 L7.81 33.12 L9.02 32 L10.4 31.02 L11.93 30.2 L13.61 29.54 L15.42 29.03 L17.37 28.69 L19.43 28.52 L21.84 28.53 L23.88 28.73 L25.81 29.09"/><g data-part="mark"><path class="liq" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt ac" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.6" r="2.3" fill="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};

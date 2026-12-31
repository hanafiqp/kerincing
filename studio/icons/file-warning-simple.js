// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-warning-simple",
  label: "File warning simple",
  group: "File actions",
  story: "Page lifts, warning wobbles",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-warning",
  line: `<g data-part="page"><path class="s n" d="M36 21.5 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L9.09 4.88 L7.83 5.63 L6.84 6.72 L6.22 8.05 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.55 41.28 L11 41.5 L27.5 41.5 L28.98 38.73 L29.91 37.44 L30.1 36.92 L30.18 34.82 L30.11 34.2 L30.18 33.6 L30.14 27.59 L30.43 26.24 L30.98 25.06 L31.71 24 L32.63 23.18 L33.68 22.52 L34.81 22.04 Z"/><path d="M36 21.75 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.98 6.52 L6.59 7.14 L6.38 7.59 L6.1 8.52 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.71 39.07 L7.3 39.86 L7.64 40.2 L8.22 40.66 L8.64 40.91 L9.32 41.21 L10.02 41.4 L10.51 41.48 L27.75 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

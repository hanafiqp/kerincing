// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-warning-simple",
  label: "User warning simple",
  group: "User roles",
  story: "Head turns, warning wobbles",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-warning",
  line: `<path class="s n" d="M27.5 42 L4.5 42 L4.61 40.14 L4.93 38.4 L5.46 36.78 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.47 32.47 L9.43 31.68 L10.47 30.98 L11.6 30.36 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L19.97 28.51 L23.11 28.63 L24.58 28.84 L26.45 29.25 L28.19 29.83 L29.79 30.56 L30.17 31.52 L30.12 35 L30.18 36.04 L30.1 37.01 L30.01 37.34 L29.05 38.54 L28.33 40.04 L27.95 41.2 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.61 40.12 L4.75 39.23 L5 38.15 L5.56 36.54 L5.91 35.79 L6.43 34.89 L6.89 34.22 L7.53 33.42 L8.09 32.82 L8.86 32.13 L9.52 31.61 L10.4 31.02 L11.14 30.59 L12.13 30.11 L13.17 29.69 L14.27 29.33 L16.38 28.84 L17.62 28.66 L18.9 28.55 L21.31 28.51 L23.63 28.69 L24.86 28.89 L26.04 29.14 L26.95 29.4 L28.04 29.77 L29.07 30.2 L30.05 30.7"/><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

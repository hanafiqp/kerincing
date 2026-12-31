// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-plus-simple",
  label: "Mail plus simple",
  group: "Mail",
  story: "Flap lifts, plus spins in",
  color: "#4C8DFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "mail-plus",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.5 14.5 L4.66 13.01 L4.94 12.05 L5.61 10.72 L6.21 9.92 L6.92 9.21 L7.72 8.61 L8.59 8.13 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.48 14 L42.5 27 L41.17 25.23 L40.34 24.39 L39.36 23.82 L38.3 23.42 L37.18 23.22 L36.04 23.21 L34.93 23.39 L33.85 23.77 L32.86 24.33 L31.99 25.06 L31.25 25.93 L30.68 26.93 L30.3 28.03 L30.12 29.19 L29.88 30.11 L28.74 30.19 L27.57 30.42 L26.48 30.86 L25.58 31.53 L24.72 32.31 L24.02 33.23 L23.25 35.37 Z"/><path d="M23 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.24 32.63 L4.94 31.95 L4.72 31.23 L4.57 30.5 L4.5 29.75 L4.5 14.5 L4.57 13.5 L4.78 12.53 L5.03 11.82 L5.48 10.93 L5.9 10.31 L6.38 9.73 L7.11 9.05 L7.72 8.61 L8.59 8.13 L9.29 7.86 L10.01 7.66 L11.25 7.5 L35.5 7.5 L36.25 7.54 L37.23 7.72 L37.95 7.94 L38.85 8.36 L39.49 8.75 L40.08 9.21 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.22 12.53 L42.39 13.26 L42.5 14.5 L42.5 27.25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", delay: 150, verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add"}],
};

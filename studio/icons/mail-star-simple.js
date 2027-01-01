// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-star-simple",
  label: "Mail star simple",
  group: "Mail",
  story: "Flap lifts, star twirls",
  color: "#4C8DFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "mail-star",
  line: `<path class="s n" d="M22 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.5 14.5 L4.66 13.01 L4.94 12.05 L5.61 10.72 L6.21 9.92 L6.92 9.21 L7.72 8.61 L8.59 8.13 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.85 8.36 L40.08 9.21 L41.1 10.31 L41.64 11.15 L42.06 12.05 L42.34 13.01 L42.48 14 L42.5 26 L41.06 24.13 L40.13 23.4 L39.08 22.85 L37.97 22.38 L35.61 22.33 L34.44 22.55 L33.36 23.07 L32.38 23.76 L31.53 24.61 L29.86 27.66 L28.95 28.03 L26.48 28.49 L25.27 28.98 L24.26 29.72 L23.47 30.66 L22.76 31.68 L22.41 32.86 L22.17 34.06 L22.24 35.29 Z"/><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g><path d="M22.25 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.24 32.63 L4.94 31.95 L4.72 31.23 L4.57 30.5 L4.5 29.75 L4.5 14.5 L4.57 13.5 L4.78 12.53 L5.03 11.82 L5.48 10.93 L5.9 10.31 L6.38 9.73 L7.11 9.05 L7.72 8.61 L8.37 8.24 L9.05 7.94 L9.77 7.72 L10.5 7.57 L11.25 7.5 L35.5 7.5 L36.25 7.54 L37.23 7.72 L37.95 7.94 L38.85 8.36 L39.49 8.75 L40.08 9.21 L40.62 9.73 L41.1 10.31 L41.52 10.93 L41.87 11.59 L42.14 12.29 L42.34 13.01 L42.46 13.75 L42.5 14.5 L42.5 26.25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {mark: null, flap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

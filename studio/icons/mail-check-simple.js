// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-check-simple",
  label: "Mail check simple",
  group: "Mail",
  story: "Flap lifts, check lands",
  color: "#4C8DFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "mail-check",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.5 14.5 L4.57 13.5 L4.94 12.05 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.31 8.9 L8.15 8.36 L9.05 7.94 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.85 8.36 L40.08 9.21 L41.1 10.31 L41.64 11.15 L42.06 12.05 L42.34 13.01 L42.48 14 L42.5 25 L41.11 25.56 L39.86 26.27 L38.7 27.3 L35.13 31.53 L34.78 31.84 L34.51 32.27 L34.2 32.54 L32.2 31.23 L31.09 30.86 L29.9 30.63 L28.8 30.69 L27.66 30.89 L26.69 31.34 L25.74 31.9 L24.91 32.62 L24.23 33.47 L23.71 34.42 L23.37 35.44 Z"/><path d="M23 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.55 9.55 L7.11 9.05 L7.93 8.48 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L35.75 7.5 L36.99 7.66 L37.71 7.86 L38.41 8.13 L39.07 8.48 L39.69 8.9 L40.27 9.38 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.28 12.77 L42.46 13.75 L42.5 14.5 L42.5 25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", delay: 150, verb: "pop", scale: 1.2, sfx: "success"}],
};

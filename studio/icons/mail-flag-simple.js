// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-flag-simple",
  label: "Mail flag simple",
  group: "Mail actions",
  story: "Flap lifts, flag waves",
  color: "#4C8DFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.6,
  simple: "mail-flag",
  line: `<path class="s n" d="M24 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L6.21 34.08 L5.61 33.28 L5.13 32.41 L4.66 30.99 L4.52 30 L4.52 14 L4.78 12.53 L5.13 11.59 L5.61 10.72 L6.55 9.55 L7.31 8.9 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 23 L34.84 23.09 L33.66 22.72 L32.31 22.18 L30.89 21.85 L29.54 21.94 L28.21 22.23 L27.01 22.8 L25.97 23.62 L25.13 24.67 L24.47 25.82 L24.16 27.19 L24.07 28.59 L24.05 35.48 Z"/><path d="M24 36.5 L11.5 36.5 L10.26 36.39 L9.53 36.22 L8.82 35.97 L8.15 35.64 L7.51 35.25 L6.92 34.79 L6.38 34.27 L5.9 33.69 L5.48 33.07 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.52 14 L4.61 13.26 L4.78 12.53 L5.03 11.82 L5.36 11.15 L5.75 10.51 L6.21 9.92 L6.73 9.38 L7.31 8.9 L8.37 8.24 L9.29 7.86 L10.26 7.61 L11.25 7.5 L35.75 7.5 L36.99 7.66 L38.18 8.03 L38.85 8.36 L39.69 8.9 L40.27 9.38 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.22 12.53 L42.39 13.26 L42.5 14.25 L42.5 23"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M30.4 28.2 V45 M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap i" d="M30.4 28.2 V45"/><path class="gap i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/><g data-part="mark"><path class="i" d="M30.4 28.2 V45"/><path class="i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M30.4 28.2 V45" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 28.2 V45" fill="none" stroke="#FF5263"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150}],
};

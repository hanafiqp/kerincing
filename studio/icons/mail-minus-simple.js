// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-minus-simple",
  label: "Mail minus simple",
  group: "Mail",
  story: "Flap lifts, minus slides",
  color: "#4C8DFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "mail-minus",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.5 14.5 L4.66 13.01 L4.94 12.05 L5.61 10.72 L6.21 9.92 L6.92 9.21 L7.72 8.61 L8.59 8.13 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.48 14 L42.48 30 L41.35 30.14 L31.69 30.11 L29.56 30.16 L28.29 30.28 L27.07 30.65 L25.94 31.23 L24.94 32.01 L24.19 32.99 L23.62 34.09 L23.26 35.27 Z"/><path d="M23 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.24 32.63 L4.94 31.95 L4.72 31.23 L4.57 30.5 L4.5 29.75 L4.5 14.5 L4.61 13.26 L4.86 12.29 L5.24 11.37 L5.61 10.72 L6.21 9.92 L6.92 9.21 L7.72 8.61 L8.59 8.13 L9.29 7.86 L10.26 7.61 L11.5 7.5 L35.75 7.5 L36.74 7.61 L37.47 7.78 L38.41 8.13 L39.28 8.61 L39.89 9.05 L40.45 9.55 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.06 12.05 L42.28 12.77 L42.43 13.5 L42.5 14.5 L42.48 30"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

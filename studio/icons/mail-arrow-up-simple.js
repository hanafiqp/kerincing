// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-arrow-up-simple",
  label: "Mail arrow up simple",
  group: "Mail actions",
  story: "Flap lifts, arrow darts",
  color: "#4C8DFF",
  accent: "#2FC274",
  body: "paper",
  size: 0.6,
  simple: "mail-arrow-up",
  line: `<path class="s n" d="M24 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L6.21 34.08 L5.61 33.28 L5.13 32.41 L4.66 30.99 L4.52 30 L4.5 14.5 L4.57 13.5 L4.78 12.53 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.31 8.9 L8.59 8.13 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.48 14 L42.5 26 L41.59 25.55 L40.79 24.8 L39.89 24.1 L38.89 23.57 L37.81 23.31 L36.7 23.15 L35.58 23.18 L33.46 23.91 L32.54 24.58 L31.7 25.32 L25.42 31.64 L24.85 32.5 L24.44 33.45 L24.21 34.45 L24.16 35.48 Z"/><path d="M24 36.5 L11.5 36.5 L10.26 36.39 L9.53 36.22 L8.82 35.97 L8.15 35.64 L7.51 35.25 L6.92 34.79 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.73 9.38 L7.31 8.9 L8.15 8.36 L8.82 8.03 L9.77 7.72 L10.75 7.54 L11.5 7.5 L35.75 7.5 L36.5 7.57 L37.23 7.72 L37.95 7.94 L38.63 8.24 L39.28 8.61 L39.89 9.05 L40.45 9.55 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.14 12.29 L42.34 13.01 L42.46 13.75 L42.5 14.5 L42.5 26.25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};

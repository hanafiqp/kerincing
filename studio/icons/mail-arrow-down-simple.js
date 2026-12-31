// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-arrow-down-simple",
  label: "Mail arrow down simple",
  group: "Mail actions",
  story: "Flap lifts, arrow darts",
  color: "#4C8DFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "mail-arrow-down",
  line: `<path class="s n" d="M24 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.5 29.5 L4.52 14 L4.78 12.53 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.72 8.61 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L36 7.52 L37.47 7.78 L38.85 8.36 L40.08 9.21 L41.1 10.31 L41.64 11.15 L42.06 12.05 L42.34 13.01 L42.48 14 L42.5 26.5 L41.14 24.64 L40.25 23.91 L39.26 23.24 L38.16 22.85 L37.01 22.66 L35.84 22.67 L34.7 22.87 L33.62 23.37 L32.62 23.95 L31.77 24.79 L31.04 25.68 L30.53 26.78 L30.22 27.96 L30.14 30.31 L29.97 31.12 L28.97 31.32 L27.96 31.65 L27.05 32.16 L26.26 32.82 L25.52 33.6 L24.93 34.49 L24.53 35.46 Z"/><path d="M24 36.5 L11.5 36.5 L10.26 36.39 L9.53 36.22 L8.82 35.97 L8.15 35.64 L7.51 35.25 L6.92 34.79 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.73 9.38 L7.31 8.9 L8.15 8.36 L8.82 8.03 L9.77 7.72 L10.75 7.54 L11.5 7.5 L35.75 7.5 L36.74 7.61 L37.47 7.78 L38.18 8.03 L38.85 8.36 L39.49 8.75 L40.08 9.21 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.22 12.53 L42.39 13.26 L42.5 14.5 L42.5 26.75"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};

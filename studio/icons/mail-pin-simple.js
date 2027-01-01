// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-pin-simple",
  label: "Mail pin simple",
  group: "Mail actions",
  story: "Flap lifts, pin is pushed in",
  color: "#4C8DFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "mail-pin",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.5 29.5 L4.52 14 L4.78 12.53 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.72 8.61 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L36 7.52 L37.47 7.78 L38.85 8.36 L40.08 9.21 L41.1 10.31 L41.87 11.59 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 22 L41.17 22.12 L39.97 22 L36.48 22.1 L32.98 22.01 L31.79 22.14 L30.59 22.36 L29.5 22.86 L28.49 23.53 L27.66 24.43 L26.99 25.46 L26.49 26.58 L26.26 27.85 L26.24 31.38 L24.1 34.58 L23.56 35.51 Z"/><g data-part="mark"><path class="s ac" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="liq" d="M36.5 38 V45.2"/></g><path d="M23 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.52 14 L4.61 13.26 L4.78 12.53 L5.03 11.82 L5.36 11.15 L5.75 10.51 L6.21 9.92 L6.73 9.38 L7.31 8.9 L8.37 8.24 L9.29 7.86 L10.26 7.61 L11.25 7.5 L35.5 7.5 L36.74 7.61 L37.95 7.94 L38.63 8.24 L39.28 8.61 L39.89 9.05 L40.45 9.55 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.14 12.29 L42.39 13.26 L42.5 14.25 L42.5 22.25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap b" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="gap i" d="M36.5 38 V45.2"/><g data-part="mark"><path class="i" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="i" d="M36.5 38 V45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 38 V45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="none" stroke="#FF8F4A"/><path d="M36.5 38 V45.2" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {mark: null, flap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150}],
};

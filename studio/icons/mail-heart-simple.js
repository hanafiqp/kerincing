// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-heart-simple",
  label: "Mail heart simple",
  group: "Mail",
  story: "Flap lifts, heart beats",
  color: "#4C8DFF",
  accent: "#FF5C93",
  body: "paper",
  size: 0.6,
  simple: "mail-heart",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L6.21 34.08 L5.61 33.28 L5.13 32.41 L4.66 30.99 L4.52 30 L4.52 14 L4.78 12.53 L5.13 11.59 L5.61 10.72 L6.55 9.55 L7.31 8.9 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 25 L41.3 25.11 L40.26 24.97 L38.22 24.94 L37.22 25.14 L36.25 25.22 L35.27 24.98 L34.26 24.92 L32.17 24.94 L30.13 25.49 L29.11 25.85 L27.25 26.98 L25.65 28.46 L24.37 30.24 L23.92 31.25 L23.28 33.32 L23.09 34.38 L23.07 35.45 Z"/><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g><path d="M23 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.55 9.55 L7.11 9.05 L7.93 8.48 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L35.75 7.5 L36.5 7.57 L37.23 7.72 L37.95 7.94 L38.63 8.24 L39.28 8.61 L39.89 9.05 L40.45 9.55 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.14 12.29 L42.34 13.01 L42.46 13.75 L42.5 14.5 L42.5 25.25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {mark: null, flap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

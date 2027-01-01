// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-warning-simple",
  label: "Mail warning simple",
  group: "Mail",
  story: "Flap lifts, warning wobbles",
  color: "#4C8DFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "mail-warning",
  line: `<path class="s n" d="M30 36.5 L11 36.48 L9.53 36.22 L8.59 35.87 L7.31 35.1 L6.55 34.45 L5.9 33.69 L5.13 32.41 L4.66 30.99 L4.52 30 L4.5 14.5 L4.57 13.5 L4.94 12.05 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.31 8.9 L8.15 8.36 L9.05 7.94 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.45 9.55 L41.1 10.31 L41.64 11.15 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 25.5 L40.96 23.67 L40.02 22.88 L38.94 22.35 L37.8 22.01 L36.61 21.85 L34.26 22.22 L33.19 22.83 L32.21 23.51 L31.38 24.45 L30.72 25.52 L30.3 26.78 L30.15 28.19 L30.12 29.48 L30.11 33.74 L30.18 36.01 Z"/><path d="M30 36.5 L11.5 36.5 L10.75 36.46 L9.53 36.22 L8.82 35.97 L8.15 35.64 L7.11 34.95 L6.21 34.08 L5.48 33.07 L5.03 32.18 L4.66 30.99 L4.52 30 L4.5 14.25 L4.57 13.5 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.92 9.21 L7.72 8.61 L8.82 8.03 L10.01 7.66 L11.25 7.5 L35.75 7.5 L36.99 7.66 L37.71 7.86 L38.41 8.13 L39.07 8.48 L39.69 8.9 L40.27 9.38 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.14 12.29 L42.34 13.01 L42.46 13.75 L42.5 14.5 L42.5 25.75"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

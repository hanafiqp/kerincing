// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-bolt-simple",
  label: "Mail bolt simple",
  group: "Mail actions",
  story: "Flap lifts, bolt zaps",
  color: "#4C8DFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "mail-bolt",
  line: `<path class="s n" d="M25 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L6.21 34.08 L5.61 33.28 L5.13 32.41 L4.66 30.99 L4.52 30 L4.5 14.5 L4.57 13.5 L4.94 12.05 L5.36 11.15 L5.9 10.31 L6.55 9.55 L7.31 8.9 L8.15 8.36 L9.05 7.94 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 22.5 L40.19 21.85 L39.02 21.61 L37.81 21.76 L36.64 22 L35.53 22.53 L34.53 23.35 L33.65 24.22 L31.04 27.51 L30.46 28.13 L26.35 33.2 L25.55 34.77 L25.34 35.62 Z"/><path d="M25 36.5 L11.5 36.5 L10.26 36.39 L9.53 36.22 L8.82 35.97 L8.15 35.64 L7.51 35.25 L6.92 34.79 L6.38 34.27 L5.61 33.28 L5.13 32.41 L4.86 31.71 L4.66 30.99 L4.52 30 L4.52 14 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.55 9.55 L7.11 9.05 L7.93 8.48 L9.05 7.94 L10.26 7.61 L11.25 7.5 L35.5 7.5 L36.74 7.61 L37.95 7.94 L38.63 8.24 L39.49 8.75 L40.08 9.21 L40.62 9.73 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.22 12.53 L42.39 13.26 L42.5 14.25 L42.5 22.75"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};

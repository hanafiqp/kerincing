// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-code-simple",
  label: "Mail code simple",
  group: "Mail actions",
  story: "Flap lifts, brackets type",
  color: "#4C8DFF",
  accent: "#B98CFF",
  body: "paper",
  size: 0.6,
  simple: "mail-code",
  line: `<path class="s n" d="M22 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.5 14.5 L4.57 13.5 L4.78 12.53 L5.13 11.59 L5.61 10.72 L6.55 9.55 L7.31 8.9 L8.15 8.36 L9.05 7.94 L10.01 7.66 L11 7.52 L36 7.52 L37.47 7.78 L38.85 8.36 L40.08 9.21 L41.1 10.31 L41.64 11.15 L42.06 12.05 L42.34 13.01 L42.48 14 L42.5 25.5 L41.37 25.43 L39.35 25.12 L38.34 25.19 L36.43 25.1 L33.53 25.12 L31.52 25.36 L30.51 25.62 L28.78 26.73 L28.06 27.46 L23.07 33.13 L22.54 34.19 L22.3 35.33 Z"/><path d="M22 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.24 32.63 L4.94 31.95 L4.72 31.23 L4.57 30.5 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.73 9.38 L7.31 8.9 L8.15 8.36 L8.82 8.03 L9.77 7.72 L10.75 7.54 L11.5 7.5 L35.75 7.5 L36.5 7.57 L37.23 7.72 L37.95 7.94 L38.63 8.24 L39.28 8.61 L39.89 9.05 L40.45 9.55 L40.95 10.11 L41.39 10.72 L41.76 11.37 L42.14 12.29 L42.34 13.01 L42.46 13.75 L42.5 14.5 L42.5 25.75"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};

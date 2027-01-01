// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-book-simple",
  label: "Mail book simple",
  group: "Mail actions",
  story: "Flap lifts, pages turn",
  color: "#4C8DFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.6,
  simple: "mail-book",
  line: `<path class="s n" d="M21.5 36.5 L11.5 36.5 L10.01 36.34 L9.05 36.06 L8.15 35.64 L6.92 34.79 L5.9 33.69 L5.13 32.41 L4.66 30.99 L4.5 29.5 L4.5 14.5 L4.57 13.5 L4.94 12.05 L5.61 10.72 L6.55 9.55 L7.72 8.61 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L35.5 7.5 L36.99 7.66 L38.41 8.13 L39.69 8.9 L40.79 9.92 L41.64 11.15 L42.22 12.53 L42.43 13.5 L42.5 14.5 L42.5 23.5 L41.11 23.96 L37.78 24.75 L36.8 25.19 L35.86 25 L33.79 24.36 L31.45 23.9 L28.86 23.8 L27.45 23.84 L26.07 24.11 L24.81 24.66 L23.73 25.46 L22.86 26.48 L22.15 27.62 L21.79 28.96 L21.65 30.33 L21.63 35.35 Z"/><path d="M21.5 36.5 L11.25 36.5 L10.5 36.43 L9.77 36.28 L9.05 36.06 L8.37 35.76 L7.72 35.39 L7.11 34.95 L6.55 34.45 L6.05 33.89 L5.61 33.28 L5.24 32.63 L4.94 31.95 L4.72 31.23 L4.57 30.5 L4.5 29.75 L4.5 14.5 L4.54 13.75 L4.72 12.77 L4.94 12.05 L5.24 11.37 L5.61 10.72 L6.05 10.11 L6.55 9.55 L7.11 9.05 L7.93 8.48 L8.59 8.13 L9.53 7.78 L10.5 7.57 L11.5 7.5 L35.75 7.5 L36.99 7.66 L37.71 7.86 L38.41 8.13 L39.07 8.48 L39.69 8.9 L40.27 9.38 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.28 12.77 L42.43 13.5 L42.5 14.25 L42.5 23.75"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap i" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/><g data-part="mark"><path class="i" d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 32.6 C34 30.6 31 30 28 30.2 V42.2 C31 42 34 42.4 36.5 44.4 C39 42.4 42 42 45 42.2 V30.2 C42 30 39 30.6 36.5 32.6 V44" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 8, cycles: 2, tone: "none", sfx: "rustle", delay: 150}],
};

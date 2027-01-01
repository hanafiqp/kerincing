// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-x-simple",
  label: "Mail x simple",
  group: "Mail",
  story: "Flap lifts, x shakes no",
  color: "#4C8DFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.6,
  simple: "mail-x",
  line: `<path class="s n" d="M27 36.5 L11.5 36.5 L10.5 36.43 L9.53 36.22 L8.15 35.64 L6.92 34.79 L6.21 34.08 L5.61 33.28 L4.94 31.95 L4.66 30.99 L4.5 29.5 L4.52 14 L4.78 12.53 L5.13 11.59 L5.61 10.72 L6.55 9.55 L7.72 8.61 L9.05 7.94 L10.01 7.66 L11 7.52 L36 7.52 L36.99 7.66 L37.95 7.94 L38.85 8.36 L39.69 8.9 L40.45 9.55 L41.1 10.31 L41.64 11.15 L42.06 12.05 L42.34 13.01 L42.5 14.5 L42.5 25 L40.21 25.36 L39.14 25.81 L38.15 26.44 L37.27 27.26 L36.52 27.55 L35.69 26.71 L34.75 26.04 L33.71 25.55 L32.62 25.27 L31.51 25.18 L30.41 25.29 L29.29 25.5 L28.3 25.97 L27.39 26.61 L26.61 27.39 L25.98 28.29 L25.5 29.29 L25.29 30.4 L25.18 31.51 L25.27 32.62 L25.56 33.7 L26.04 34.74 L26.71 35.68 Z"/><path d="M27.25 36.5 L11.5 36.5 L10.5 36.43 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L5.9 33.69 L5.36 32.85 L4.94 31.95 L4.66 30.99 L4.52 30 L4.52 14 L4.61 13.26 L4.78 12.53 L5.03 11.82 L5.36 11.15 L5.75 10.51 L6.21 9.92 L6.73 9.38 L7.31 8.9 L8.37 8.24 L9.29 7.86 L10.26 7.61 L11.25 7.5 L35.75 7.5 L36.99 7.66 L37.71 7.86 L38.41 8.13 L39.07 8.48 L39.69 8.9 L40.27 9.38 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.28 12.77 L42.46 13.75 L42.5 14.5 L42.5 25"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {flap: null, mark: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {part: "mark", delay: 150, verb: "ring", pivot: [36.75, 36.75], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny"}],
};

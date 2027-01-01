// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mail-edit-simple",
  label: "Mail edit simple",
  group: "Mail",
  story: "Flap lifts, pencil scribbles",
  color: "#4C8DFF",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.6,
  simple: "mail-edit",
  line: `<path class="s n" d="M23 36.5 L11.5 36.5 L10.01 36.34 L8.59 35.87 L7.31 35.1 L6.21 34.08 L5.61 33.28 L4.94 31.95 L4.66 30.99 L4.52 30 L4.52 14 L4.78 12.53 L5.13 11.59 L5.61 10.72 L6.55 9.55 L7.31 8.9 L8.59 8.13 L10.01 7.66 L11 7.52 L35.5 7.5 L36.5 7.57 L37.47 7.78 L38.85 8.36 L40.08 9.21 L40.79 9.92 L41.39 10.72 L41.87 11.59 L42.22 12.53 L42.48 14 L42.5 23 L40.18 22.46 L38.98 22.48 L37.81 22.69 L36.68 23.11 L35.63 23.71 L31.86 27.39 L30.76 28.61 L28.05 31.32 L26.79 32.47 L26.22 33.14 L24.74 34.62 L24.03 35.51 Z"/><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path d="M23.25 36.5 L11.5 36.5 L10.75 36.46 L10.01 36.34 L9.29 36.14 L8.59 35.87 L7.93 35.52 L7.31 35.1 L6.73 34.62 L6.21 34.08 L5.75 33.49 L5.36 32.85 L5.03 32.18 L4.78 31.47 L4.61 30.74 L4.5 29.75 L4.52 14 L4.61 13.26 L4.78 12.53 L5.03 11.82 L5.48 10.93 L5.9 10.31 L6.38 9.73 L6.92 9.21 L7.51 8.75 L8.37 8.24 L9.29 7.86 L10.26 7.61 L11.25 7.5 L35.75 7.5 L36.99 7.66 L38.18 8.03 L38.85 8.36 L39.69 8.9 L40.27 9.38 L40.79 9.92 L41.25 10.51 L41.64 11.15 L41.97 11.82 L42.22 12.53 L42.39 13.26 L42.5 14.25 L42.5 23"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z"/><g data-part="flap"><path class="ko i" d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H35.5 A7 7 0 0 1 42.5 14.5 V29.5 A7 7 0 0 1 35.5 36.5 H11.5 A7 7 0 0 1 4.5 29.5 V14.5 A7 7 0 0 1 11.5 7.5 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M6.8 12.5 L20.8 20.9 A5 5 0 0 0 26.2 20.9 L40.2 12.5" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {mark: null, flap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 12.5], mode: "fold", fold: 0.7, hold: 160, material: "paper"}, {verb: "ring", part: "mark", pivot: [43.5, 29.7], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};

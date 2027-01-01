// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-minus-simple",
  label: "Briefcase minus simple",
  group: "Work & school",
  story: "Case swings, minus slides",
  color: "#B9743F",
  accent: "#5B7CFF",
  body: "leather",
  size: 1.2,
  simple: "briefcase-minus",
  line: `<g data-part="case"><path class="s n" d="M22.96 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L5.13 35.07 L4.8 34.7 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.84 17 L3.95 16.02 L4.09 15.55 L4.51 14.66 L5.13 13.89 L5.5 13.56 L6.33 13.04 L6.79 12.85 L7.75 12.63 L8.24 12.6 L33.76 12.6 L34.74 12.71 L35.67 13.04 L36.5 13.56 L36.87 13.89 L37.2 14.26 L37.72 15.09 L38.05 16.02 L38.13 16.51 L38.16 29.97 L37.62 30.2 L36.7 30.1 L33.25 30.19 L29.45 30.14 L28.45 30.23 L27.44 30.44 L25.76 31.38 L24.37 32.75 L23.83 33.57 L23.46 34.46 L23.25 35.4 Z"/><path d="M22.86 36.36 L7.75 36.33 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.65 34.51 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.87 16.51 L3.95 16.02 L4.17 15.32 L4.65 14.45 L5.13 13.89 L5.5 13.56 L5.9 13.27 L6.56 12.93 L7.5 12.66 L8.24 12.6 L33.76 12.6 L34.74 12.71 L35.44 12.93 L35.89 13.15 L36.69 13.72 L37.35 14.45 L37.83 15.32 L38.05 16.02 L38.13 16.51 L38.16 29.97"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6 M3.84 23.16 H38.16 M21 20.52 V25.8"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z"/><path class="i" d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6"/><path class="ko i" d="M3.84 23.16 H38.16"/><path class="ko i" d="M21 20.52 V25.8"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z" fill="#B9743F" stroke="#B9743F"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6" fill="none" stroke="#B9743F"/><path d="M3.84 23.16 H38.16" fill="none" stroke="#fff"/><path d="M21 20.52 V25.8" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {case: null, mark: null},
  motion: [{verb: "ring", part: "case", pivot: [21, 5.6], amp: 6, cycles: 1, tone: "none", sfx: "clasp"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

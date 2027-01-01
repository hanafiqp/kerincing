// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-check-simple",
  label: "Briefcase check simple",
  group: "Basic shopping",
  story: "Case swings, check lands",
  color: "#B9743F",
  accent: "#2FC274",
  body: "leather",
  size: 1.2,
  simple: "briefcase-check",
  line: `<g data-part="case"><path class="s n" d="M22.96 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L4.8 34.7 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.84 17 L3.95 16.02 L4.28 15.09 L4.51 14.66 L5.13 13.89 L5.9 13.27 L6.79 12.85 L7.75 12.63 L8.24 12.6 L33.76 12.6 L34.74 12.71 L35.67 13.04 L36.5 13.56 L36.87 13.89 L37.2 14.26 L37.72 15.09 L38.05 16.02 L38.16 17 L38.16 27.47 L37.35 28.9 L34.91 31.69 L34.68 32.09 L34.4 32.32 L34.2 32.65 L33.32 31.9 L32.4 31.33 L31.44 30.95 L30.42 30.67 L29.49 30.64 L28.52 30.72 L26.73 31.28 L25.92 31.75 L24.57 33.01 L23.58 34.58 L23.36 35.46 Z"/><path d="M23.11 36.36 L7.75 36.33 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.65 34.51 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.85 16.75 L4.01 15.78 L4.17 15.32 L4.51 14.66 L5.13 13.89 L5.5 13.56 L6.11 13.15 L6.79 12.85 L7.26 12.71 L8.24 12.6 L33.76 12.6 L34.74 12.71 L35.67 13.04 L36.5 13.56 L37.2 14.26 L37.61 14.87 L37.83 15.32 L38.1 16.26 L38.16 17 L38.16 27.72"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6 M3.84 23.16 H38.16 M21 20.52 V25.8"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z"/><path class="i" d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6"/><path class="ko i" d="M3.84 23.16 H38.16"/><path class="ko i" d="M21 20.52 V25.8"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z" fill="#B9743F" stroke="#B9743F"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6" fill="none" stroke="#B9743F"/><path d="M3.84 23.16 H38.16" fill="none" stroke="#fff"/><path d="M21 20.52 V25.8" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {case: null, mark: null},
  motion: [{verb: "ring", part: "case", pivot: [21, 5.6], amp: 6, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

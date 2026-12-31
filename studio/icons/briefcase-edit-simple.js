// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "briefcase-edit-simple",
  label: "Briefcase edit simple",
  group: "Work & school",
  story: "Case swings, pencil scribbles",
  color: "#B9743F",
  accent: "#5B7CFF",
  body: "leather",
  size: 1.2,
  simple: "briefcase-edit",
  line: `<g data-part="case"><path class="s n" d="M23.45 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L4.8 34.7 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.84 17 L3.95 16.02 L4.28 15.09 L4.51 14.66 L5.13 13.89 L5.5 13.56 L6.33 13.04 L7.26 12.71 L8.24 12.6 L33.76 12.6 L34.74 12.71 L35.67 13.04 L36.5 13.56 L36.87 13.89 L37.2 14.26 L37.72 15.09 L38.05 16.02 L38.13 16.51 L38.16 22.49 L36.24 23.3 L35.39 23.93 L31.67 27.6 L28.93 30.44 L27.93 31.33 L27.51 31.86 L24.52 34.76 L23.93 35.52 Z"/><path d="M23.35 36.36 L7.75 36.33 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.8 34.7 L4.39 34.09 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.84 17 L3.95 16.02 L4.17 15.32 L4.65 14.45 L5.31 13.72 L5.9 13.27 L6.56 12.93 L7.26 12.71 L7.99 12.61 L33.76 12.6 L34.25 12.63 L34.98 12.77 L35.89 13.15 L36.69 13.72 L37.2 14.26 L37.49 14.66 L37.91 15.55 L38.1 16.26 L38.15 16.75 L38.16 22.49"/><path d="M14.4 12.6 L14.41 8.84 L14.53 8.13 L14.79 7.46 L15.04 7.05 L15.35 6.68 L15.7 6.35 L16.09 6.07 L16.52 5.85 L16.97 5.69 L17.44 5.59 L17.92 5.56 L24.32 5.57 L24.8 5.63 L25.26 5.76 L25.7 5.95 L26.11 6.2 L26.48 6.51 L26.96 7.05 L27.31 7.68 L27.53 8.36 L27.6 9.08 L27.6 12.6 M3.84 23.16 L36.42 23.16 M21 20.52 L21 25.8"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z"/><path class="i" d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6"/><path class="ko i" d="M3.84 23.16 H38.16"/><path class="ko i" d="M21 20.52 V25.8"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M8.24 12.6 H33.76 A4.4 4.4 0 0 1 38.16 17 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V17 A4.4 4.4 0 0 1 8.24 12.6 Z" fill="#B9743F" stroke="#B9743F"/><path d="M14.4 12.6 V9.08 A3.52 3.52 0 0 1 17.92 5.56 H24.08 A3.52 3.52 0 0 1 27.6 9.08 V12.6" fill="none" stroke="#B9743F"/><path d="M3.84 23.16 H38.16" fill="none" stroke="#fff"/><path d="M21 20.52 V25.8" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {case: null, mark: null},
  motion: [{verb: "ring", part: "case", pivot: [21, 5.6], amp: 6, cycles: 1, tone: "none", sfx: "clasp"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};

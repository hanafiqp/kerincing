// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-edit-simple",
  label: "Sticky note edit simple",
  group: "Basic documents",
  story: "Note peels up, pencil scribbles",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-edit",
  line: `<g data-part="note"><path class="s n" d="M23.07 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L6.89 35.95 L6.27 35.18 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.71 8.98 L6.04 8.05 L6.27 7.62 L6.89 6.85 L7.66 6.23 L8.55 5.81 L9.02 5.67 L10 5.56 L32.49 5.59 L33.45 5.81 L34.34 6.23 L35.11 6.85 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 22.88 L35.56 23.82 L34.8 24.48 L32.95 26.42 L31.88 27.38 L30.07 29.28 L28.25 31.01 L26.89 32.49 L26.27 32.98 L25.78 33.56 L25.13 34.15 L23.93 35.56 L23.5 36.37 Z"/><path d="M23.04 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L7.26 36.28 L6.72 35.77 L6.15 34.97 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.66 9.22 L5.93 8.28 L6.27 7.62 L6.89 6.85 L7.45 6.37 L8.32 5.89 L9.02 5.67 L10 5.56 L32 5.56 L32.98 5.67 L33.45 5.81 L34.13 6.11 L34.93 6.68 L35.59 7.41 L36.07 8.28 L36.29 8.98 L36.37 9.47 L36.4 23.12 M24.52 34.5 L24.52 29.76 L24.58 29.02 L24.69 28.54 L24.96 27.85 L25.33 27.21 L25.81 26.65 L26.37 26.17 L27.01 25.8 L27.7 25.53 L28.18 25.42 L28.92 25.36 L33.66 25.36"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};

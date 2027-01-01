// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-check-simple",
  label: "Sticky note check simple",
  group: "Basic documents",
  story: "Note peels up, check lands",
  color: "#FFBE2E",
  accent: "#2FC274",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-check",
  line: `<g data-part="note"><path class="s n" d="M23.07 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L6.89 35.95 L6.27 35.18 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.71 8.98 L5.85 8.51 L6.27 7.62 L6.89 6.85 L7.26 6.52 L8.09 6 L8.55 5.81 L9.51 5.59 L10 5.56 L32.49 5.59 L33.45 5.81 L34.34 6.23 L35.11 6.85 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 25.36 L31.16 30.6 L30.41 30.68 L29.39 30.6 L28.41 30.71 L26.58 31.34 L26.12 31.57 L25.76 31.86 L24.73 32.85 L24.09 33.6 L23.53 34.9 L23.23 35.81 L23.2 36.76 Z"/><path d="M23.04 37.24 L10 37.24 L9.26 37.18 L8.32 36.91 L7.87 36.69 L7.26 36.28 L6.56 35.58 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.61 9.71 L5.77 8.74 L6.15 7.83 L6.56 7.22 L7.26 6.52 L7.87 6.11 L8.55 5.81 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.68 5.89 L34.34 6.23 L35.11 6.85 L35.59 7.41 L36.07 8.28 L36.29 8.98 L36.39 9.71 L36.4 25.36 L31.16 30.6 M24.52 32.75 L24.53 29.51 L24.69 28.54 L24.96 27.85 L25.33 27.21 L25.81 26.65 L26.58 26.03 L27.01 25.8 L27.7 25.53 L28.67 25.37 L36.4 25.36"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

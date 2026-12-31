// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-plus-simple",
  label: "Sticky note plus simple",
  group: "Basic documents",
  story: "Note peels up, plus spins in",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-plus",
  line: `<g data-part="note"><path class="s n" d="M23.07 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L6.89 35.95 L6.27 35.18 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.63 9.47 L5.71 8.98 L6.04 8.05 L6.27 7.62 L6.89 6.85 L7.26 6.52 L8.09 6 L9.02 5.67 L9.51 5.59 L32.49 5.59 L33.45 5.81 L34.34 6.23 L35.11 6.85 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 22.88 L35.54 23.23 L33.88 23.67 L32.4 24.58 L31.8 25.24 L30.78 26.64 L30.23 28.33 L30.11 29.2 L30.14 30.13 L28.34 30.21 L27.54 30.47 L25.94 31.23 L25.25 31.77 L24.16 33.1 L23.77 33.87 L23.43 34.67 L23.24 35.51 L23.2 36.37 Z"/><path d="M23.04 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L7.26 36.28 L6.72 35.77 L6.15 34.97 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.66 9.22 L5.93 8.28 L6.27 7.62 L6.72 7.03 L7.26 6.52 L8.09 6 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.45 5.81 L34.13 6.11 L34.93 6.68 L35.59 7.41 L36.07 8.28 L36.29 8.98 L36.37 9.47 L36.4 22.88 M24.52 32.25 L24.53 29.51 L24.63 28.78 L24.77 28.31 L25.07 27.63 L25.33 27.21 L25.81 26.65 L26.18 26.32 L26.79 25.91 L27.47 25.61 L27.94 25.47 L28.67 25.37 L31.41 25.36"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

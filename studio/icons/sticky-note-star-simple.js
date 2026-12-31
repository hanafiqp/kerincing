// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-star-simple",
  label: "Sticky note star simple",
  group: "Lists & layers",
  story: "Note peels up, star twirls",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-star",
  line: `<g data-part="note"><path class="s n" d="M22.58 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L6.89 35.95 L6.27 35.18 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.71 8.98 L6.04 8.05 L6.56 7.22 L7.26 6.52 L8.09 6 L8.55 5.81 L9.51 5.59 L32 5.56 L32.98 5.67 L33.45 5.81 L33.91 6 L34.74 6.52 L35.44 7.22 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 21.88 L35.49 22.34 L34.6 22.53 L33.74 22.88 L32.22 23.92 L31.57 24.59 L31.04 25.39 L29.88 27.76 L29.14 27.99 L27.22 28.23 L26.31 28.55 L25.41 28.95 L24.61 29.49 L23.92 30.15 L23.27 30.87 L22.75 31.68 L22.48 32.59 L22.12 34.44 L22.4 36.33 Z"/><path d="M22.55 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L7.26 36.28 L6.72 35.77 L6.15 34.97 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.66 9.22 L5.93 8.28 L6.27 7.62 L6.72 7.03 L7.26 6.52 L8.09 6 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.91 6 L34.74 6.52 L35.44 7.22 L35.85 7.83 L36.07 8.28 L36.34 9.22 L36.4 9.96 L36.4 22.13 M24.55 29.27 L24.77 28.31 L25.19 27.42 L25.81 26.65 L26.58 26.03 L27.47 25.61 L28.18 25.42 L28.92 25.36 L30.91 25.36"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

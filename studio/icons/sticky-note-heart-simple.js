// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-heart-simple",
  label: "Sticky note heart simple",
  group: "Lists & layers",
  story: "Note peels up, heart beats",
  color: "#FFBE2E",
  accent: "#FF5C93",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-heart",
  line: `<g data-part="note"><path class="s n" d="M23.07 37.24 L10 37.24 L9.02 37.13 L8.09 36.8 L7.66 36.57 L6.89 35.95 L6.56 35.58 L6.04 34.75 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.63 9.47 L5.85 8.51 L6.27 7.62 L6.89 6.85 L7.66 6.23 L8.55 5.81 L9.51 5.59 L10 5.56 L32 5.56 L32.98 5.67 L33.91 6 L34.74 6.52 L35.11 6.85 L35.44 7.22 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 24.86 L35.63 25.05 L34.02 24.86 L31.54 25.07 L29.11 25.85 L28.35 26.24 L26.95 27.25 L25.67 28.43 L25.13 29.12 L24.63 29.83 L23.85 31.39 L23.59 32.21 L23.21 33.89 L23.11 34.73 L23.05 36.41 Z"/><path d="M23.04 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L7.26 36.28 L6.72 35.77 L6.15 34.97 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.61 9.71 L5.71 8.98 L6.04 8.05 L6.41 7.41 L7.07 6.68 L7.66 6.23 L8.55 5.81 L9.26 5.62 L10 5.56 L32 5.56 L32.74 5.62 L33.22 5.73 L33.91 6 L34.34 6.23 L35.11 6.85 L35.73 7.62 L36.15 8.51 L36.37 9.47 L36.4 25.11 M24.52 29.76 L24.63 28.78 L24.96 27.85 L25.48 27.02 L26.18 26.32 L27.01 25.8 L27.94 25.47 L28.67 25.37 L30.17 25.36"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

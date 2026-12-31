// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-search-simple",
  label: "Sticky note search simple",
  group: "Lists & layers",
  story: "Note peels up, lens looks round",
  color: "#FFBE2E",
  accent: "#46C8FF",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-search",
  line: `<g data-part="note"><path class="s n" d="M22.58 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L6.89 35.95 L6.27 35.18 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.63 9.47 L5.71 8.98 L6.04 8.05 L6.27 7.62 L6.89 6.85 L7.26 6.52 L8.09 6 L9.02 5.67 L9.51 5.59 L32.49 5.59 L33.45 5.81 L34.34 6.23 L35.11 6.85 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 22.38 L35.49 22.62 L33.64 22.54 L32.72 22.64 L30.01 23.42 L28.32 24.27 L26.04 25.99 L24.3 28.26 L23.45 29.95 L23.15 30.85 L22.66 32.65 L22.55 33.58 L22.5 34.5 L22.7 36.33 Z"/><path d="M22.8 37.24 L9.51 37.21 L8.55 36.99 L7.66 36.57 L7.26 36.28 L6.72 35.77 L6.15 34.97 L5.85 34.29 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.66 9.22 L5.93 8.28 L6.27 7.62 L6.72 7.03 L7.26 6.52 L8.09 6 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.45 5.81 L34.13 6.11 L34.93 6.68 L35.59 7.41 L36.07 8.28 L36.29 8.98 L36.37 9.47 L36.4 22.63"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

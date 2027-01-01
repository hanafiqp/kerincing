// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-warning-simple",
  label: "Sticky note warning simple",
  group: "Lists & layers",
  story: "Note peels up, warning wobbles",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-warning",
  line: `<g data-part="note"><path class="s n" d="M29.76 32 L24.52 37.24 L9.51 37.21 L9.02 37.13 L8.09 36.8 L7.26 36.28 L6.89 35.95 L6.56 35.58 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.63 9.47 L5.85 8.51 L6.27 7.62 L6.56 7.22 L7.26 6.52 L8.09 6 L9.02 5.67 L10 5.56 L32 5.56 L32.98 5.67 L33.91 6 L34.74 6.52 L35.11 6.85 L35.44 7.22 L35.96 8.05 L36.29 8.98 L36.37 9.47 L36.4 21.39 L35.84 21.86 L34.74 22.05 L34.2 22.23 L33.18 22.73 L32.71 23.05 L31.86 23.84 L31.14 24.77 L30.57 25.82 L30.36 26.39 L30.24 27.05 L30.11 28.34 L30.17 31.53 Z"/><path d="M29.94 31.82 L24.52 37.24 L9.75 37.23 L9.02 37.13 L8.32 36.91 L7.66 36.57 L6.89 35.95 L6.27 35.18 L5.93 34.52 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.63 9.47 L5.77 8.74 L5.93 8.28 L6.27 7.62 L6.89 6.85 L7.66 6.23 L8.55 5.81 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.91 6 L34.74 6.52 L35.44 7.22 L35.85 7.83 L36.07 8.28 L36.34 9.22 L36.4 9.96 L36.4 21.63 M24.52 37.24 L24.53 29.51 L24.69 28.54 L25.07 27.63 L25.48 27.02 L25.99 26.48 L26.58 26.03 L27.24 25.69 L27.7 25.53 L28.43 25.39 L30.67 25.36"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-clock-simple",
  label: "Sticky note clock simple",
  group: "Lists & layers",
  story: "Note peels up, hands tick",
  color: "#FFBE2E",
  accent: "#B98CFF",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-clock",
  line: `<g data-part="note"><path class="s n" d="M19.68 37.24 L10 37.24 L9.02 37.13 L8.09 36.8 L7.26 36.28 L6.56 35.58 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.63 9.47 L5.85 8.51 L6.27 7.62 L6.89 6.85 L7.66 6.23 L8.55 5.81 L9.51 5.59 L10 5.56 L32 5.56 L32.98 5.67 L33.91 6 L34.74 6.52 L35.44 7.22 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 19.4 L35.26 19.7 L33.06 19.82 L31.97 20 L29.84 20.6 L28.82 21.01 L26.87 22.04 L25.95 22.66 L24.27 24.09 L22.81 25.75 L22.18 26.65 L21.61 27.6 L20.68 29.61 L20.06 31.72 L19.86 32.81 L19.7 35.01 L19.74 36.12 Z"/><path d="M19.6 37.24 L10 37.24 L9.26 37.18 L8.32 36.91 L7.87 36.69 L7.26 36.28 L6.56 35.58 L6.27 35.18 L5.93 34.52 L5.71 33.82 L5.6 32.84 L5.61 9.71 L5.71 8.98 L5.93 8.28 L6.27 7.62 L6.89 6.85 L7.45 6.37 L8.09 6 L9.02 5.67 L9.75 5.57 L32 5.56 L32.98 5.67 L33.68 5.89 L34.34 6.23 L34.74 6.52 L35.44 7.22 L35.85 7.83 L36.07 8.28 L36.34 9.22 L36.4 9.96 L36.4 19.65"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {note: null, mark: null, hands: "mark"},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

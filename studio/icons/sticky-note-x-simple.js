// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-x-simple",
  label: "Sticky note x simple",
  group: "Basic documents",
  story: "Note peels up, x shakes no",
  color: "#FFBE2E",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "sticky-note-x",
  line: `<g data-part="note"><path class="s n" d="M26.27 35.49 L24.52 37.24 L9.51 37.21 L9.02 37.13 L8.09 36.8 L7.26 36.28 L6.89 35.95 L6.56 35.58 L6.04 34.75 L5.71 33.82 L5.6 32.84 L5.6 9.96 L5.63 9.47 L5.85 8.51 L6.27 7.62 L6.89 6.85 L7.66 6.23 L8.55 5.81 L9.51 5.59 L10 5.56 L32 5.56 L32.98 5.67 L33.45 5.81 L33.91 6 L34.74 6.52 L35.44 7.22 L35.73 7.62 L35.96 8.05 L36.29 8.98 L36.4 9.96 L36.4 25.36 L35.7 26.06 L35.15 26.27 L33.77 25.54 L32.28 25.18 L30.02 25.28 L29.29 25.5 L27.37 26.63 L26.83 27.15 L25.93 28.34 L25.24 30.49 L25.23 32.73 L25.42 33.47 L26.11 34.89 Z"/><path d="M26.27 35.49 L24.52 37.24 L10 37.24 L9.02 37.13 L8.32 36.91 L7.87 36.69 L7.07 36.12 L6.41 35.39 L6.04 34.75 L5.85 34.29 L5.71 33.82 L5.61 33.09 L5.6 9.96 L5.66 9.22 L5.93 8.28 L6.27 7.62 L6.89 6.85 L7.45 6.37 L8.32 5.89 L9.02 5.67 L10 5.56 L32.25 5.57 L32.98 5.67 L33.45 5.81 L33.91 6 L34.55 6.37 L35.28 7.03 L35.85 7.83 L36.23 8.74 L36.39 9.71 L36.4 25.36 L35.53 26.23 M24.52 37.24 L24.53 29.51 L24.63 28.78 L24.85 28.08 L25.19 27.42 L25.64 26.83 L26.18 26.32 L26.79 25.91 L27.47 25.61 L28.18 25.42 L28.67 25.37 L29.67 25.36 M33.41 25.36 L36.4 25.36"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z"/><path class="ko i" d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M24.52 37.24 H10 A4.4 4.4 0 0 1 5.6 32.84 V9.96 A4.4 4.4 0 0 1 10 5.56 H32 A4.4 4.4 0 0 1 36.4 9.96 V25.36 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M24.52 37.24 V29.76 A4.4 4.4 0 0 1 28.92 25.36 H36.4" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {note: null, mark: null},
  motion: [{verb: "open", part: "note", hinge: [21, 5.6], mode: "fold", fold: 0.86, hold: 60, material: "paper", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};

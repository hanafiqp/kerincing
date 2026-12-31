// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-flag-simple",
  label: "Calendar flag simple",
  group: "Plans on the calendar",
  story: "Slides out and back, then swings",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-flag",
  line: `<g data-part="page"><path class="s n" d="M24 41 L11.5 41 L10.5 40.93 L9.53 40.72 L8.15 40.14 L6.92 39.29 L5.9 38.19 L5.36 37.35 L4.94 36.45 L4.66 35.49 L4.52 34.5 L4.52 14.5 L4.78 13.03 L5.13 12.09 L5.61 11.22 L6.55 10.05 L7.31 9.4 L8.59 8.63 L9.53 8.28 L10.5 8.07 L11.5 8 L32 8.02 L33.47 8.28 L34.85 8.86 L36.08 9.71 L37.1 10.81 L37.87 12.09 L38.22 13.03 L38.43 14 L38.5 15 L38.5 23 L34.11 23.03 L32.71 22.26 L31.29 21.91 L29.87 21.88 L28.51 22.16 L27.27 22.73 L26.13 23.48 L25.26 24.54 L24.56 25.72 L24.14 27.05 L24.01 28.49 L24.09 31.17 L24.04 35.61 L24.1 39.84 Z"/><path d="M24 41 L11.5 41 L10.26 40.89 L9.53 40.72 L8.82 40.47 L8.15 40.14 L7.51 39.75 L6.92 39.29 L6.38 38.77 L5.9 38.19 L5.48 37.57 L5.03 36.68 L4.78 35.97 L4.61 35.24 L4.5 34.25 L4.5 14.75 L4.66 13.51 L4.94 12.55 L5.48 11.43 L6.05 10.61 L6.55 10.05 L7.11 9.55 L7.72 9.11 L8.37 8.74 L9.53 8.28 L10.26 8.11 L11 8.02 L31.75 8 L32.99 8.16 L33.95 8.44 L34.63 8.74 L35.49 9.25 L36.08 9.71 L36.62 10.23 L37.25 11.01 L37.64 11.65 L37.97 12.32 L38.22 13.03 L38.39 13.76 L38.5 14.75 L38.5 23"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="liq" d="M30.4 28.2 V45 M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap i" d="M30.4 28.2 V45"/><path class="gap i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/><g data-part="mark"><path class="i" d="M30.4 28.2 V45"/><path class="i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M30.4 28.2 V45" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 28.2 V45" fill="none" stroke="#FFC83D"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150}],
};

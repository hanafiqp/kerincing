// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-pin-simple",
  label: "Calendar pin simple",
  group: "Plans on the calendar",
  story: "Slides out and back, then gets pressed",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-pin",
  line: `<g data-part="page"><path class="s n" d="M23.5 41 L11.5 41 L10.5 40.93 L9.05 40.56 L7.72 39.89 L6.55 38.95 L5.61 37.78 L5.13 36.91 L4.78 35.97 L4.57 35 L4.5 34 L4.52 14.5 L4.78 13.03 L5.36 11.65 L5.9 10.81 L6.55 10.05 L7.72 9.11 L9.05 8.44 L10.5 8.07 L11.5 8 L32 8.02 L32.99 8.16 L33.95 8.44 L34.85 8.86 L36.08 9.71 L36.79 10.42 L37.64 11.65 L38.22 13.03 L38.43 14 L38.5 15 L38.5 22 L36.1 22.01 L34.91 22.09 L32.43 22.05 L31.19 22.24 L29.99 22.62 L28.92 23.28 L27.96 24.1 L27.15 25.07 L26.65 26.3 L26.28 27.53 L26.2 31.25 L25.79 32.1 L24.69 33.75 L23.99 34.63 L23.2 36.66 L23.03 37.75 L23.36 39.9 Z"/><path d="M23.5 41 L11.5 41 L10.26 40.89 L9.53 40.72 L8.82 40.47 L8.15 40.14 L7.51 39.75 L6.92 39.29 L6.38 38.77 L5.9 38.19 L5.48 37.57 L5.03 36.68 L4.78 35.97 L4.61 35.24 L4.5 34.25 L4.5 14.75 L4.66 13.51 L4.94 12.55 L5.48 11.43 L6.05 10.61 L6.55 10.05 L7.11 9.55 L7.72 9.11 L8.37 8.74 L9.53 8.28 L10.26 8.11 L11 8.02 L31.5 8 L32.74 8.11 L33.71 8.36 L34.63 8.74 L35.28 9.11 L35.89 9.55 L36.45 10.05 L36.95 10.61 L37.39 11.22 L37.76 11.87 L38.14 12.79 L38.39 13.76 L38.5 14.75 L38.5 22"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="s ac" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="liq" d="M36.5 38 V45.2"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap b" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="gap i" d="M36.5 38 V45.2"/><g data-part="mark"><path class="i" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="i" d="M36.5 38 V45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 38 V45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="none" stroke="#FFC83D"/><path d="M36.5 38 V45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150}],
};

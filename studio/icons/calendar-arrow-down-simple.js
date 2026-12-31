// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-arrow-down-simple",
  label: "Calendar arrow down simple",
  group: "Calls & calendar",
  story: "Slides out and back",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-arrow-down",
  line: `<g data-part="page"><path class="s n" d="M25 41 L11.5 41 L10.5 40.93 L9.05 40.56 L7.72 39.89 L6.55 38.95 L5.61 37.78 L5.13 36.91 L4.78 35.97 L4.57 35 L4.5 34 L4.5 15 L4.66 13.51 L5.13 12.09 L5.9 10.81 L6.55 10.05 L7.31 9.4 L8.59 8.63 L9.53 8.28 L10.5 8.07 L11.5 8 L31.5 8 L32.5 8.07 L33.47 8.28 L34.41 8.63 L35.69 9.4 L36.45 10.05 L37.1 10.81 L37.64 11.65 L38.22 13.03 L38.43 14 L38.5 15 L38.5 22.5 L37.32 22.67 L36.17 22.65 L35.04 22.83 L33.95 23.2 L32.95 23.75 L32.05 24.46 L31.29 25.33 L30.69 26.33 L30.33 27.5 L30.13 28.67 L30.17 30.88 L29.42 31.2 L28.42 31.45 L27.5 31.89 L26.61 32.45 L25.84 33.16 L25.23 33.99 L24.68 34.9 L24.22 36.92 L24.12 37.98 L24.31 39.02 L24.68 40 Z"/><path d="M25 41 L11.5 41 L10.26 40.89 L9.53 40.72 L8.82 40.47 L8.15 40.14 L7.51 39.75 L6.92 39.29 L6.38 38.77 L5.61 37.78 L5.13 36.91 L4.86 36.21 L4.61 35.24 L4.5 34.25 L4.5 15 L4.57 14 L4.86 12.79 L5.24 11.87 L5.9 10.81 L6.38 10.23 L6.92 9.71 L7.51 9.25 L8.15 8.86 L8.82 8.53 L9.53 8.28 L10.26 8.11 L11 8.02 L31.75 8 L32.99 8.16 L33.95 8.44 L34.63 8.74 L35.49 9.25 L36.08 9.71 L36.62 10.23 L37.1 10.81 L37.52 11.43 L37.87 12.09 L38.14 12.79 L38.39 13.76 L38.5 14.75 L38.5 22.75"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FFC83D"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};

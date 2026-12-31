// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-arrow-up-simple",
  label: "Calendar arrow up simple",
  group: "Calls & calendar",
  story: "Slides out and back",
  color: "#FF6B5E",
  accent: "#2FC274",
  body: "paper",
  size: 0.8,
  simple: "calendar-arrow-up",
  line: `<g data-part="page"><path class="s n" d="M27 41 L11.5 41 L10.5 40.93 L9.53 40.72 L8.15 40.14 L6.92 39.29 L5.9 38.19 L5.36 37.35 L4.94 36.45 L4.66 35.49 L4.52 34.5 L4.5 15 L4.57 14 L4.78 13.03 L5.13 12.09 L5.61 11.22 L6.55 10.05 L7.31 9.4 L8.15 8.86 L9.05 8.44 L10.01 8.16 L11 8.02 L32 8.02 L33.47 8.28 L34.41 8.63 L35.69 9.4 L36.45 10.05 L37.1 10.81 L37.64 11.65 L38.22 13.03 L38.43 14 L38.5 15 L38.5 23 L37.3 23.17 L36.14 23.15 L34.99 23.33 L33.89 23.71 L32.87 24.27 L31.97 24.99 L31.2 25.87 L26.87 30.1 L25.43 31.62 L24.84 32.52 L24.43 33.5 L24.2 34.54 L24.15 35.61 L24.54 37.7 L24.96 38.66 L25.55 39.54 L26.3 40.3 Z"/><path d="M27 41 L11.5 41 L10.5 40.93 L9.29 40.64 L8.59 40.37 L7.93 40.02 L7.31 39.6 L6.73 39.12 L6.21 38.58 L5.75 37.99 L5.24 37.13 L4.86 36.21 L4.61 35.24 L4.5 34 L4.5 14.75 L4.57 14 L4.78 13.03 L5.13 12.09 L5.61 11.22 L6.05 10.61 L6.55 10.05 L7.11 9.55 L7.72 9.11 L8.59 8.63 L9.29 8.36 L10.01 8.16 L10.75 8.04 L11.5 8 L31.5 8 L32.74 8.11 L33.95 8.44 L34.63 8.74 L35.49 9.25 L36.08 9.71 L36.62 10.23 L37.25 11.01 L37.64 11.65 L37.97 12.32 L38.22 13.03 L38.39 13.76 L38.5 14.75 L38.5 23.25"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};

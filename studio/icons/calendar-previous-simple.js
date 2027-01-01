// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-previous-simple",
  label: "Calendar previous simple",
  group: "Calls & calendar",
  story: "Slides out and back",
  color: "#FF6B5E",
  accent: "#9B6BFF",
  body: "paper",
  size: 0.8,
  simple: "calendar-previous",
  line: `<g data-part="page"><path class="s n" d="M24.5 41 L11.5 41 L10.5 40.93 L9.05 40.56 L7.72 39.89 L6.55 38.95 L5.61 37.78 L5.13 36.91 L4.78 35.97 L4.57 35 L4.5 34 L4.5 15 L4.66 13.51 L5.13 12.09 L5.9 10.81 L6.55 10.05 L7.31 9.4 L8.59 8.63 L9.53 8.28 L10.5 8.07 L11.5 8 L31.5 8 L32.5 8.07 L33.47 8.28 L34.41 8.63 L35.69 9.4 L36.45 10.05 L37.1 10.81 L37.64 11.65 L38.22 13.03 L38.43 14 L38.5 15 L38.5 24.5 L37.5 24.42 L36.5 24.2 L34.44 24.22 L33.43 24.45 L32.48 24.86 L31.62 25.43 L30.15 26.84 L29.5 27.57 L25.99 30.97 L24.46 32.57 L23.89 33.53 L23.18 35.66 L23.15 36.79 L23.32 37.9 L23.68 38.97 L24.22 39.96 Z"/><path d="M24.75 41 L11.5 41 L10.26 40.89 L9.53 40.72 L8.82 40.47 L8.15 40.14 L7.51 39.75 L6.92 39.29 L6.38 38.77 L5.9 38.19 L5.48 37.57 L5.03 36.68 L4.78 35.97 L4.61 35.24 L4.5 34.25 L4.5 14.75 L4.66 13.51 L5.03 12.32 L5.48 11.43 L6.21 10.42 L7.11 9.55 L7.72 9.11 L8.37 8.74 L9.53 8.28 L10.26 8.11 L11 8.02 L31.75 8 L32.99 8.16 L33.71 8.36 L34.41 8.63 L35.07 8.98 L35.69 9.4 L36.27 9.88 L36.79 10.42 L37.25 11.01 L37.64 11.65 L37.97 12.32 L38.28 13.27 L38.43 14 L38.5 14.75 L38.5 24.75"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="liq" d="M44 36.5 H29.5 M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap i" d="M44 36.5 H29.5"/><path class="gap i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/><g data-part="mark"><path class="i" d="M44 36.5 H29.5"/><path class="i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M44 36.5 H29.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 36.5 H29.5" fill="none" stroke="#9B6BFF"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};

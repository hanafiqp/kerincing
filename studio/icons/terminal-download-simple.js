// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-download-simple",
  label: "Terminal download simple",
  group: "Device states",
  story: "Cursor blinks, arrow drops in",
  color: "#12B886",
  accent: "#FFC83D",
  body: "ui",
  size: 0.9,
  simple: "terminal-download",
  line: `<g data-part="base"><path class="s n" d="M25.91 36.36 L8.24 36.36 L7.26 36.25 L6.33 35.92 L5.5 35.4 L5.13 35.07 L4.8 34.7 L4.28 33.87 L3.95 32.94 L3.87 32.45 L3.87 10.35 L3.95 9.86 L4.28 8.93 L4.8 8.1 L5.5 7.4 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L34.74 6.55 L35.67 6.88 L36.5 7.4 L36.87 7.73 L37.49 8.5 L37.72 8.93 L38.05 9.86 L38.16 10.84 L38.16 21.15 L37.13 21.31 L35.11 21.37 L34.14 21.69 L32.39 22.72 L31.03 24.32 L30.58 25.33 L30.24 26.35 L29.72 26.96 L28.92 27.22 L28.19 27.62 L26.97 28.71 L26.4 29.33 L25.97 30.04 L25.68 30.82 L25.26 32.41 L25.23 33.24 L25.37 34.07 L25.81 35.63 Z"/><path d="M26.08 36.36 L7.99 36.35 L7.02 36.19 L6.11 35.81 L5.31 35.24 L4.8 34.7 L4.39 34.09 L4.09 33.41 L3.9 32.7 L3.84 31.96 L3.85 10.59 L3.9 10.1 L4.09 9.39 L4.39 8.71 L4.8 8.1 L5.31 7.56 L6.11 6.99 L7.02 6.61 L7.99 6.45 L33.76 6.44 L34.74 6.55 L35.44 6.77 L36.1 7.11 L36.5 7.4 L37.2 8.1 L37.61 8.71 L37.83 9.16 L38.1 10.1 L38.16 10.84 L38.16 21.28"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 L28 27.56"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#FFC83D"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#FFC83D"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};

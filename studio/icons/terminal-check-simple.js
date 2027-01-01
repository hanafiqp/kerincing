// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-check-simple",
  label: "Terminal check simple",
  group: "Device actions",
  story: "Cursor blinks, check lands",
  color: "#12B886",
  accent: "#FFC83D",
  body: "ui",
  size: 0.9,
  simple: "terminal-check",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.84 10.84 L3.95 9.86 L4.28 8.93 L4.51 8.5 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L37.91 9.39 L38.05 9.86 L38.16 10.84 L38.16 27.54 L37.36 28.9 L34.92 31.69 L34.68 32.09 L34.41 32.32 L34.21 32.65 L33.33 31.89 L32.4 31.33 L31.44 30.94 L30.42 30.67 L29.49 30.64 L28.53 30.71 L26.73 31.28 L25.92 31.75 L25.23 32.34 L24.57 33.01 L24.05 33.77 L23.58 34.58 L23.36 35.46 Z"/><path d="M23.11 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.5 35.4 L4.96 34.89 L4.39 34.09 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.85 10.59 L3.9 10.1 L4.09 9.39 L4.51 8.5 L4.96 7.91 L5.31 7.56 L6.11 6.99 L6.79 6.69 L7.26 6.55 L8.24 6.44 L33.76 6.44 L34.5 6.5 L34.98 6.61 L35.67 6.88 L36.1 7.11 L36.87 7.73 L37.49 8.5 L37.91 9.39 L38.13 10.35 L38.16 27.74"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 H30.24"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

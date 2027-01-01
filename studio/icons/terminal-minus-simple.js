// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-minus-simple",
  label: "Terminal minus simple",
  group: "Device states",
  story: "Cursor blinks, minus slides",
  color: "#12B886",
  accent: "#FF8F4A",
  body: "ui",
  size: 0.9,
  simple: "terminal-minus",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.84 10.84 L3.95 9.86 L4.09 9.39 L4.28 8.93 L4.8 8.1 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L37.91 9.39 L38.05 9.86 L38.16 10.84 L38.16 30 L37.17 30.14 L29.45 30.13 L28.45 30.23 L27.52 30.49 L26.59 30.86 L25.76 31.38 L24.37 32.75 L23.84 33.57 L23.46 34.46 L23.25 35.4 Z"/><path d="M22.86 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.5 35.4 L4.96 34.89 L4.39 34.09 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.85 10.59 L3.9 10.1 L4.09 9.39 L4.28 8.93 L4.65 8.29 L5.13 7.73 L5.5 7.4 L5.9 7.11 L6.56 6.77 L7.26 6.55 L8.24 6.44 L33.76 6.44 L34.5 6.5 L35.21 6.69 L35.67 6.88 L36.31 7.25 L37.04 7.91 L37.61 8.71 L37.99 9.62 L38.15 10.59 L38.16 29.97"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 H30.24"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

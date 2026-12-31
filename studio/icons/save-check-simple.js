// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-check-simple",
  label: "Save check simple",
  group: "Basic documents",
  story: "Shutter clicks, check lands",
  color: "#E64980",
  accent: "#2FC274",
  body: "plastic",
  size: 0.6,
  simple: "save-check",
  line: `<path class="s n" d="M22.99 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.45 35.95 L5.83 35.18 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.27 8.98 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.65 6 L8.11 5.81 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 29.42 L34.27 32.5 L33.73 32.23 L32.81 31.52 L31.9 31.08 L30.99 30.81 L30.03 30.64 L29.1 30.63 L28.23 30.78 L27.34 31.02 L26.54 31.4 L25.76 31.87 L24.44 33.09 L23.57 34.64 L23.21 36.35 Z"/><path d="M22.99 37.24 L9.56 37.24 L8.82 37.18 L7.88 36.91 L7.43 36.69 L6.82 36.28 L6.12 35.58 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.17 9.71 L5.22 9.22 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.43 6.11 L8.11 5.81 L8.58 5.67 L9.56 5.56 L27.16 5.56 L36.84 15.24 L36.84 29.37 M13.08 37.24 L13.08 25.8 L28.92 25.8 L28.92 30.53"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/></g></svg>`,
  parts: {shutter: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

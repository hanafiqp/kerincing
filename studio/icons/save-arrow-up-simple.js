// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-arrow-up-simple",
  label: "Save arrow up simple",
  group: "Lists & layers",
  story: "Shutter clicks, arrow darts",
  color: "#E64980",
  accent: "#2FC274",
  body: "plastic",
  size: 0.6,
  simple: "save-arrow-up",
  line: `<path class="s n" d="M23.98 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.45 35.95 L5.83 35.18 L5.6 34.75 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.27 8.98 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.65 6 L8.11 5.81 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 23.06 L35.95 23.16 L34.22 23.55 L33.4 23.92 L32.66 24.43 L31.97 24.99 L31.38 25.68 L30.2 26.78 L25.88 31.17 L25.35 31.79 L24.96 32.5 L24.31 33.99 L24.15 34.8 L24.2 36.43 Z"/><path d="M24.23 37.24 L9.07 37.21 L8.11 36.99 L7.22 36.57 L6.45 35.95 L5.83 35.18 L5.6 34.75 L5.33 34.06 L5.22 33.58 L5.16 32.84 L5.16 9.96 L5.22 9.22 L5.49 8.28 L5.83 7.62 L6.28 7.03 L6.82 6.52 L7.65 6 L8.58 5.67 L9.31 5.57 L27.16 5.56 L36.84 15.24 L36.84 22.92 M13.08 37.24 L13.08 25.8 L28.92 25.8 L28.92 27.79"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {shutter: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-download-simple",
  label: "Table download simple",
  group: "Chart actions",
  story: "Rows line up, arrow drops in",
  color: "#3B82F6",
  accent: "#2FC274",
  body: "ui",
  size: 0.6,
  simple: "table-download",
  line: `<g data-part="base"><path class="s n" d="M25.93 36.36 L8.19 36.33 L7.7 36.25 L6.77 35.92 L5.94 35.4 L5.57 35.07 L5.24 34.7 L4.72 33.87 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.95 8.5 L5.57 7.73 L6.34 7.11 L7.23 6.69 L7.7 6.55 L8.68 6.44 L33.81 6.47 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.43 7.73 L37.05 8.5 L37.28 8.93 L37.61 9.86 L37.72 10.84 L37.72 21.15 L36.71 21.3 L35.72 21.32 L34.75 21.51 L33.81 21.85 L32.94 22.36 L31.44 23.7 L30.89 24.61 L30.48 25.62 L30.19 26.63 L28.08 27.74 L27.39 28.19 L26.8 28.77 L25.91 30.14 L25.63 30.91 L25.24 32.48 L25.22 33.29 L25.36 34.11 L25.81 35.64 Z"/><path d="M26.1 36.36 L8.19 36.33 L7.46 36.19 L6.55 35.81 L5.75 35.24 L5.09 34.51 L4.72 33.87 L4.53 33.41 L4.39 32.94 L4.29 32.21 L4.28 10.84 L4.34 10.1 L4.53 9.39 L4.83 8.71 L5.24 8.1 L5.94 7.4 L6.55 6.99 L7.46 6.61 L8.43 6.45 L33.32 6.44 L34.3 6.55 L35 6.77 L35.66 7.11 L36.06 7.4 L36.76 8.1 L37.17 8.71 L37.39 9.16 L37.66 10.1 L37.72 10.84 L37.72 21.28"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 L30.23 26.24"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#2FC274"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#2FC274"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};

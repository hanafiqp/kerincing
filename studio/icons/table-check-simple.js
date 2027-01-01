// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-check-simple",
  label: "Table check simple",
  group: "Chart actions",
  story: "Rows line up, check lands",
  color: "#3B82F6",
  accent: "#2FC274",
  body: "ui",
  size: 0.6,
  simple: "table-check",
  line: `<g data-part="base"><path class="s n" d="M22.97 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L4.95 34.3 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.72 8.93 L4.95 8.5 L5.57 7.73 L6.34 7.11 L7.23 6.69 L7.7 6.55 L8.68 6.44 L33.81 6.47 L34.77 6.69 L35.66 7.11 L36.43 7.73 L37.05 8.5 L37.47 9.39 L37.61 9.86 L37.72 10.84 L37.72 28.03 L37.04 29.27 L34.81 31.83 L34.34 32.46 L33.96 32.44 L33.05 31.72 L32.1 31.18 L31.13 30.82 L29.24 30.62 L27.47 31.01 L26.58 31.34 L25.79 31.81 L25.1 32.4 L24.04 33.83 L23.57 34.62 L23.36 35.48 Z"/><path d="M23.12 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L5.24 34.7 L4.83 34.09 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.29 10.59 L4.34 10.1 L4.53 9.39 L4.95 8.5 L5.57 7.73 L6.13 7.25 L6.55 6.99 L7.46 6.61 L7.94 6.5 L8.68 6.44 L33.32 6.44 L34.06 6.5 L34.77 6.69 L35.23 6.88 L35.87 7.25 L36.6 7.91 L37.17 8.71 L37.55 9.62 L37.69 10.35 L37.72 28.23"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 H37.72"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

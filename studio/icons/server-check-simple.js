// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-check-simple",
  label: "Server check simple",
  group: "Cloud & servers",
  story: "Pops",
  color: "#7A6BFF",
  accent: "#2FC274",
  body: "metal",
  size: 1.8,
  simple: "server-check",
  line: `<path class="s n" d="M22.97 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.54 35.63 L5.89 34.98 L5.43 34.19 L5.19 33.3 L5.16 27.12 L5.19 26.66 L5.43 25.77 L5.89 24.98 L6.19 24.63 L6.92 24.07 L7.77 23.72 L8.68 23.6 L33.32 23.6 L34.23 23.72 L35.08 24.07 L35.46 24.33 L36.11 24.98 L36.57 25.77 L36.81 26.66 L36.84 29.03 L36.37 30.05 L34.78 31.84 L34.35 32.46 L34.04 32.51 L33.16 31.77 L32.3 31.27 L31.44 30.95 L30.52 30.71 L28.7 30.66 L27.83 30.82 L26.26 31.51 L24.93 32.58 L23.91 33.95 L23.56 34.72 L23.36 35.53 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M23.12 36.36 L8.44 36.35 L7.96 36.29 L7.5 36.16 L6.85 35.85 L6.46 35.57 L5.95 35.06 L5.67 34.67 L5.36 34.02 L5.19 33.32 L5.16 32.84 L5.17 26.88 L5.23 26.4 L5.36 25.94 L5.55 25.5 L5.8 25.09 L6.11 24.72 L6.46 24.39 L7.06 23.99 L7.73 23.73 L8.2 23.63 L8.68 23.6 L33.32 23.6 L34.04 23.67 L34.5 23.8 L34.94 23.99 L35.54 24.39 L36.05 24.9 L36.45 25.5 L36.71 26.17 L36.83 26.88 L36.84 29.36"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {led1: null, mark: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

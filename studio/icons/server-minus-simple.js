// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-minus-simple",
  label: "Server minus simple",
  group: "Cloud & servers",
  story: "Pops, then slides out and back",
  color: "#7A6BFF",
  accent: "#FF8F4A",
  body: "metal",
  size: 1.8,
  simple: "server-minus",
  line: `<path class="s n" d="M22.97 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.54 35.63 L5.89 34.98 L5.43 34.19 L5.19 33.3 L5.16 27.12 L5.28 26.21 L5.63 25.36 L6.19 24.63 L6.92 24.07 L7.33 23.87 L8.22 23.63 L33.32 23.6 L34.23 23.72 L35.08 24.07 L35.46 24.33 L36.11 24.98 L36.37 25.36 L36.72 26.21 L36.84 27.12 L36.84 29.98 L36.42 30.1 L35.6 30.16 L32.77 30.11 L29.28 30.17 L28.33 30.22 L27.53 30.48 L25.94 31.24 L25.25 31.78 L24.69 32.42 L24.16 33.11 L23.77 33.87 L23.43 34.67 L23.24 35.51 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M22.87 36.36 L8.44 36.35 L7.96 36.29 L7.5 36.16 L6.85 35.85 L6.46 35.57 L5.95 35.06 L5.67 34.67 L5.36 34.02 L5.19 33.32 L5.16 32.84 L5.17 26.88 L5.23 26.4 L5.36 25.94 L5.55 25.5 L5.8 25.09 L6.11 24.72 L6.46 24.39 L6.85 24.11 L7.28 23.89 L7.96 23.67 L8.68 23.6 L33.32 23.6 L34.04 23.67 L34.5 23.8 L34.94 23.99 L35.54 24.39 L36.05 24.9 L36.33 25.29 L36.55 25.72 L36.77 26.4 L36.83 26.88 L36.84 29.86"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/></g></svg>`,
  parts: {led1: null, mark: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

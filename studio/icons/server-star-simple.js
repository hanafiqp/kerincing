// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-star-simple",
  label: "Server star simple",
  group: "Cloud actions",
  story: "Pops, then spins once",
  color: "#7A6BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "server-star",
  line: `<path class="s n" d="M21.99 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.54 35.63 L5.89 34.98 L5.43 34.19 L5.19 33.3 L5.16 27.12 L5.28 26.21 L5.63 25.36 L6.19 24.63 L6.92 24.07 L7.33 23.87 L8.22 23.63 L32.33 23.6 L31.39 24.78 L31 25.41 L29.8 27.83 L27.02 28.31 L26.31 28.55 L25.6 28.85 L23.8 30.18 L23.32 30.75 L22.64 32.05 L22.16 34.18 L22.22 35.64 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M22.37 36.36 L8.44 36.35 L7.96 36.29 L7.5 36.16 L7.06 35.97 L6.65 35.72 L6.11 35.24 L5.67 34.67 L5.45 34.24 L5.29 33.79 L5.17 33.08 L5.17 26.88 L5.23 26.4 L5.36 25.94 L5.55 25.5 L5.95 24.9 L6.46 24.39 L7.06 23.99 L7.73 23.73 L8.44 23.61 L32.32 23.6"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/></g></svg>`,
  parts: {mark: null, led1: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

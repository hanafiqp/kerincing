// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-plus-simple",
  label: "Server plus simple",
  group: "Cloud & servers",
  story: "Pops, then spins once",
  color: "#7A6BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "server-plus",
  line: `<path class="s n" d="M22.97 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.54 35.63 L5.89 34.98 L5.43 34.19 L5.19 33.3 L5.16 27.12 L5.19 26.66 L5.43 25.77 L5.89 24.98 L6.54 24.33 L7.33 23.87 L8.22 23.63 L33.78 23.63 L33.18 24.14 L32.01 24.94 L31.11 26.12 L30.46 27.42 L30.16 28.9 L30.17 29.69 L29.88 30.11 L28.44 30.25 L26.96 30.63 L26.3 30.97 L25.12 31.84 L24.2 32.95 L23.83 33.58 L23.23 35.64 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M22.87 36.36 L8.44 36.35 L7.96 36.29 L7.5 36.16 L7.06 35.97 L6.65 35.72 L6.11 35.24 L5.67 34.67 L5.45 34.24 L5.29 33.79 L5.17 33.08 L5.17 26.88 L5.23 26.4 L5.36 25.94 L5.55 25.5 L5.95 24.9 L6.46 24.39 L7.06 23.99 L7.73 23.73 L8.44 23.61 L33.32 23.6 L33.8 23.63"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {led1: null, mark: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

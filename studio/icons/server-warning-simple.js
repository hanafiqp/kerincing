// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-warning-simple",
  label: "Server warning simple",
  group: "Cloud & servers",
  story: "Pops, then swings",
  color: "#7A6BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "server-warning",
  line: `<path class="s n" d="M29.87 36.36 L8.68 36.36 L7.77 36.24 L6.92 35.89 L6.19 35.33 L5.63 34.6 L5.28 33.75 L5.16 32.84 L5.19 26.66 L5.43 25.77 L5.63 25.36 L6.19 24.63 L6.54 24.33 L6.92 24.07 L7.77 23.72 L8.68 23.6 L31.84 23.6 L31.03 24.93 L30.23 27.05 L30.13 27.84 L30.17 36.1 Z"/><path class="s" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><g data-part="led1"><circle class="pt" cx="12.2" cy="12.82" r="2.4"/></g><path d="M30.08 36.36 L8.68 36.36 L8.2 36.33 L7.5 36.16 L7.06 35.97 L6.65 35.72 L6.28 35.41 L5.95 35.06 L5.67 34.67 L5.45 34.24 L5.23 33.56 L5.16 32.84 L5.16 27.12 L5.19 26.64 L5.36 25.94 L5.55 25.5 L5.8 25.09 L6.11 24.72 L6.46 24.39 L7.06 23.99 L7.73 23.73 L8.2 23.63 L8.68 23.6 L31.83 23.6"/><circle class="pt" cx="12.2" cy="29.98" r="2.4"/><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="b" d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z"/><path class="b" d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z"/><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="led1"><circle class="ko pt" cx="12.2" cy="12.82" r="2.4"/></g><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g><circle class="ko pt" cx="12.2" cy="29.98" r="2.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.68 23.6 H33.32 A3.52 3.52 0 0 1 36.84 27.12 V32.84 A3.52 3.52 0 0 1 33.32 36.36 H8.68 A3.52 3.52 0 0 1 5.16 32.84 V27.12 A3.52 3.52 0 0 1 8.68 23.6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M8.68 6.44 H33.32 A3.52 3.52 0 0 1 36.84 9.96 V15.68 A3.52 3.52 0 0 1 33.32 19.2 H8.68 A3.52 3.52 0 0 1 5.16 15.68 V9.96 A3.52 3.52 0 0 1 8.68 6.44 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="led1"><circle cx="12.2" cy="12.82" r="2.4" fill="#fff"/></g><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g><circle cx="12.2" cy="29.98" r="2.4" fill="#fff"/></g></svg>`,
  parts: {led1: null, mark: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

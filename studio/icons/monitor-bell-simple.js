// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-bell-simple",
  label: "Monitor bell simple",
  group: "Screens",
  story: "Screen wakes, bell rings",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "glass",
  size: 1.6,
  simple: "monitor-bell",
  line: `<g data-part="base"><path class="s n" d="M24.93 29.76 L7.75 29.73 L6.79 29.51 L6.33 29.32 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L3.95 26.34 L3.84 25.36 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L36.87 7.29 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 21.87 L35.45 21.94 L33.44 22.22 L31.49 22.77 L30.28 23.38 L29.14 24.09 L28.14 24.98 L27.23 25.94 L26.44 26.97 L25.75 28.05 L25.25 29.24 Z"/><path d="M24.84 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.5 28.8 L4.8 28.1 L4.39 27.49 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.85 10.15 L4.01 9.18 L4.39 8.27 L4.65 7.85 L5.13 7.29 L5.9 6.67 L6.33 6.44 L7.02 6.17 L7.75 6.03 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.61 8.27 L37.83 8.72 L38.1 9.66 L38.16 10.4 L38.16 21.87"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L22.75 36.8"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="liq" d="M35 45.2 H38"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="gap i" d="M35 45.2 H38"/><g data-part="mark"><path class="i" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="i" d="M35 45.2 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 45.2 H38" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="none" stroke="#FFC83D"/><path d="M35 45.2 H38" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};

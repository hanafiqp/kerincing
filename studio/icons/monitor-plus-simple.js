// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-plus-simple",
  label: "Monitor plus simple",
  group: "Basic devices",
  story: "Screen wakes, plus spins in",
  color: "#8B5CF6",
  accent: "#5B7CFF",
  body: "plastic",
  size: 1.6,
  simple: "monitor-plus",
  line: `<g data-part="base"><path class="s n" d="M29.83 29.76 L8.24 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L3.95 26.34 L3.87 25.85 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.51 8.06 L5.13 7.29 L5.9 6.67 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L36.87 7.29 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 22.87 L37.63 23.25 L36.19 23.2 L35.24 23.26 L33.44 23.97 L33.02 24.18 L32.24 24.75 L31.57 25.45 L30.57 27.12 L30.4 27.58 L30.13 29.05 L30.14 29.58 Z"/><path d="M30.04 29.76 L7.99 29.75 L7.26 29.65 L6.56 29.43 L5.9 29.09 L5.31 28.64 L4.8 28.1 L4.28 27.27 L3.95 26.34 L3.85 25.61 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.8 7.66 L5.5 6.96 L6.11 6.55 L6.79 6.25 L7.5 6.06 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.61 8.27 L37.83 8.72 L38.1 9.66 L38.16 10.4 L38.16 23.12"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L22.99 36.8"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

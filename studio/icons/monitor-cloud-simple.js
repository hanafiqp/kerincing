// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-cloud-simple",
  label: "Monitor cloud simple",
  group: "Screens",
  story: "Screen wakes, cloud drifts",
  color: "#8B5CF6",
  accent: "#3F9BFF",
  body: "glass",
  size: 1.6,
  simple: "monitor-cloud",
  line: `<g data-part="base"><path class="s n" d="M24.93 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L4.09 26.81 L3.95 26.34 L3.84 25.36 L3.87 9.91 L3.95 9.42 L4.28 8.49 L4.8 7.66 L5.5 6.96 L6.33 6.44 L6.79 6.25 L7.75 6.03 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 23.86 L37.56 23.95 L35.8 23.95 L34.05 24.2 L33.48 24.33 L31.31 25.22 L30.28 25.77 L28.03 27.6 L27.31 28.51 L25.69 29.5 Z"/><path d="M25.34 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.5 28.8 L4.8 28.1 L4.39 27.49 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.85 10.15 L4.01 9.18 L4.17 8.72 L4.51 8.06 L4.96 7.47 L5.31 7.12 L5.69 6.81 L6.33 6.44 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.21 6.25 L35.89 6.55 L36.69 7.12 L37.35 7.85 L37.83 8.72 L38.05 9.42 L38.13 9.91 L38.16 23.86"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L21.25 36.8"/></g><g data-part="mark"><path class="s ac" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/><g data-part="mark"><path class="i" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "wind", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-link-simple",
  label: "Monitor link simple",
  group: "Screens",
  story: "Screen wakes, links pull tight",
  color: "#8B5CF6",
  accent: "#2FC274",
  body: "glass",
  size: 1.6,
  simple: "monitor-link",
  line: `<g data-part="base"><path class="s n" d="M27.87 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L4.09 26.81 L3.95 26.34 L3.84 25.36 L3.87 9.91 L3.95 9.42 L4.28 8.49 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.33 6.44 L7.26 6.11 L7.75 6.03 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 22.37 L37.55 22.74 L36.42 23 L35.35 23.45 L34.35 23.98 L33.43 24.59 L32.6 25.26 L30.47 27.3 L29.92 28.06 L29.46 28.85 L29.29 29.28 L28.86 29.45 L28.5 29.7 Z"/><path d="M28.06 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.69 28.95 L5.13 28.47 L4.65 27.91 L4.28 27.27 L3.95 26.34 L3.85 25.61 L3.84 10.4 L3.95 9.42 L4.17 8.72 L4.39 8.27 L4.96 7.47 L5.69 6.81 L6.33 6.44 L6.79 6.25 L7.5 6.06 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.61 8.27 L37.83 8.72 L38.1 9.66 L38.16 10.4 L38.16 22.37"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L22.75 36.8"/></g><g data-part="mark"><path class="liq" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8 M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="gap i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/><g data-part="mark"><path class="i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#2FC274"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};

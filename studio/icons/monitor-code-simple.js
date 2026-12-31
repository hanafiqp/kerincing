// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-code-simple",
  label: "Monitor code simple",
  group: "Device actions",
  story: "Screen wakes, brackets type",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "glass",
  size: 1.6,
  simple: "monitor-code",
  line: `<g data-part="base"><path class="s n" d="M25.91 29.76 L7.75 29.73 L6.79 29.51 L6.33 29.32 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L3.95 26.34 L3.87 25.85 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.8 7.66 L5.5 6.96 L6.33 6.44 L6.79 6.25 L7.75 6.03 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L36.87 7.29 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 24.86 L37.57 25.18 L36.52 25.1 L34.94 25.17 L32.74 25.13 L31.63 25.32 L30.52 25.62 L29.54 26.19 L28.62 26.86 L27.9 27.75 L26.35 29.37 Z"/><path d="M25.83 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.5 28.8 L4.8 28.1 L4.39 27.49 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.85 10.15 L3.95 9.42 L4.09 8.95 L4.39 8.27 L4.65 7.85 L5.13 7.29 L5.5 6.96 L5.9 6.67 L6.56 6.33 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.21 6.25 L35.89 6.55 L36.69 7.12 L37.35 7.85 L37.83 8.72 L38.05 9.42 L38.13 9.91 L38.16 24.86"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L22 36.8"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#FFC83D"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};

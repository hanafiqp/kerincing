// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-clock-simple",
  label: "Monitor clock simple",
  group: "Device actions",
  story: "Screen wakes, hands tick",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "glass",
  size: 1.6,
  simple: "monitor-clock",
  line: `<g data-part="base"><path class="s n" d="M20.51 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L4.09 26.81 L3.95 26.34 L3.84 25.36 L3.84 10.4 L3.95 9.42 L4.28 8.49 L4.51 8.06 L5.13 7.29 L5.9 6.67 L6.33 6.44 L7.26 6.11 L8.24 6 L34.25 6.03 L34.74 6.11 L35.67 6.44 L36.5 6.96 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 19.87 L37.27 19.87 L35.53 19.71 L34.65 19.7 L32.91 19.84 L32.04 19.99 L30.35 20.42 L29.53 20.71 L27.93 21.43 L26.43 22.33 L25.72 22.84 L24.39 23.98 L23.78 24.6 L23.2 25.26 L22.17 26.67 L21.71 27.42 L20.93 28.98 Z"/><path d="M20.38 29.76 L7.75 29.73 L6.79 29.51 L5.9 29.09 L5.13 28.47 L4.51 27.7 L4.09 26.81 L3.95 26.34 L3.85 25.61 L3.85 10.15 L4.01 9.18 L4.17 8.72 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.11 6.55 L6.79 6.25 L7.26 6.11 L8.24 6 L33.76 6 L34.74 6.11 L35.44 6.33 L36.31 6.81 L37.04 7.47 L37.61 8.27 L37.83 8.72 L38.05 9.42 L38.16 10.4 L38.16 19.87"/><path d="M13.52 36.8 L19.5 36.8"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#FFC83D"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

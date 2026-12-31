// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "monitor-pause-simple",
  label: "Monitor pause simple",
  group: "Basic devices",
  story: "Screen wakes, bars press in",
  color: "#8B5CF6",
  accent: "#FF8F4A",
  body: "plastic",
  size: 1.6,
  simple: "monitor-pause",
  line: `<g data-part="base"><path class="s n" d="M25.91 29.76 L7.75 29.73 L6.79 29.51 L6.33 29.32 L5.9 29.09 L5.13 28.47 L4.8 28.1 L4.28 27.27 L3.95 26.34 L3.84 25.36 L3.84 10.4 L3.95 9.42 L4.09 8.95 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.33 6.44 L6.79 6.25 L7.75 6.03 L8.24 6 L33.76 6 L34.74 6.11 L35.67 6.44 L36.5 6.96 L36.87 7.29 L37.2 7.66 L37.72 8.49 L38.05 9.42 L38.13 9.91 L38.16 23.37 L37.54 23.64 L36.96 23.61 L36.37 23.7 L35.79 23.62 L32.14 23.62 L30.88 23.79 L29.7 24.26 L28.11 25.29 L27.27 26.24 L26.6 27.32 L26.21 28.56 L26.1 29.2 Z"/><path d="M25.83 29.76 L7.99 29.75 L7.02 29.59 L6.33 29.32 L5.69 28.95 L4.96 28.29 L4.51 27.7 L4.17 27.04 L3.95 26.34 L3.85 25.61 L3.85 10.15 L4.01 9.18 L4.17 8.72 L4.51 8.06 L5.13 7.29 L5.5 6.96 L6.11 6.55 L6.79 6.25 L7.26 6.11 L8.24 6 L33.26 6 L34.01 6.01 L34.74 6.11 L35.21 6.25 L35.89 6.55 L36.69 7.12 L37.35 7.85 L37.83 8.72 L38.05 9.42 L38.13 9.91 L38.16 23.37"/><path d="M21 29.76 L21 36.8 M13.52 36.8 L25.99 36.8"/></g><g data-part="mark"><path class="liq" d="M32.4 30 V43 M40.6 30 V43"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z"/><path class="i" d="M21 29.76 V36.8"/><path class="i" d="M13.52 36.8 H28.48"/></g><path class="gap b" d="M32.4 30 H40.6 V43 H32.4 Z"/><path class="gap i" d="M32.4 30 V43"/><path class="gap i" d="M40.6 30 V43"/><g data-part="mark"><path class="i" d="M32.4 30 V43"/><path class="i" d="M40.6 30 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6 H33.76 A4.4 4.4 0 0 1 38.16 10.4 V25.36 A4.4 4.4 0 0 1 33.76 29.76 H8.24 A4.4 4.4 0 0 1 3.84 25.36 V10.4 A4.4 4.4 0 0 1 8.24 6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M21 29.76 V36.8" fill="none" stroke="#8B5CF6"/><path d="M13.52 36.8 H28.48" fill="none" stroke="#8B5CF6"/></g><path d="M32.4 30 H40.6 V43 H32.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.4 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.6 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.4 30 V43" fill="none" stroke="#FF8F4A"/><path d="M40.6 30 V43" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-plus-simple",
  label: "Terminal plus simple",
  group: "Device actions",
  story: "Cursor blinks, plus spins in",
  color: "#12B886",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "terminal-plus",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.28 33.87 L3.95 32.94 L3.84 31.96 L3.84 10.84 L3.95 9.86 L4.09 9.39 L4.28 8.93 L4.8 8.1 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L34.25 6.47 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L38.05 9.86 L38.13 10.35 L38.16 23.12 L37.25 23.22 L35.46 23.24 L34.58 23.44 L32.95 24.2 L32.24 24.75 L31.07 26.14 L30.64 26.95 L30.17 28.75 L30.15 29.71 L29.7 30.15 L28.75 30.18 L26.95 30.65 L26.13 31.08 L25.42 31.63 L24.75 32.25 L24.2 32.97 L23.44 34.59 L23.24 35.47 Z"/><path d="M22.86 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.85 10.59 L3.95 9.86 L4.28 8.93 L4.65 8.29 L5.31 7.56 L5.9 7.11 L6.79 6.69 L7.5 6.5 L8.24 6.44 L33.76 6.44 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.61 8.71 L37.83 9.16 L38.1 10.1 L38.16 10.84 L38.16 23.26"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 H30.24"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

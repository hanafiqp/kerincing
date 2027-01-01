// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-play-simple",
  label: "TV play simple",
  group: "Device actions",
  story: "Screen flickers, play pops",
  color: "#F2B632",
  accent: "#2FC274",
  body: "plastic",
  size: 1.8,
  simple: "tv-play",
  line: `<g data-part="base"><path class="s n" d="M25.42 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L5.13 35.95 L4.8 35.58 L4.28 34.75 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.09 15.11 L4.51 14.22 L4.8 13.82 L5.13 13.45 L5.9 12.83 L6.79 12.41 L7.75 12.19 L8.24 12.16 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.5 13.12 L36.87 13.45 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 25.44 L37.42 25.21 L34.75 23.68 L33.7 23.25 L32.65 23.09 L31.56 23.02 L30.54 23.2 L29.57 23.55 L27.8 24.61 L26.47 26.18 L26.05 27.14 L25.79 28.17 L25.61 29.2 L25.68 30.3 L25.62 34.78 L25.7 36.42 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M25.58 37.24 L7.99 37.23 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.96 35.77 L4.51 35.18 L4.17 34.52 L3.95 33.82 L3.85 33.09 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.8 13.82 L5.31 13.28 L5.9 12.83 L6.56 12.49 L7.26 12.27 L7.99 12.17 L33.76 12.16 L34.5 12.22 L35.21 12.41 L36.1 12.83 L36.5 13.12 L37.04 13.63 L37.61 14.43 L37.83 14.88 L38.05 15.58 L38.16 16.56 L38.16 25.44"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "play", delay: 150}],
};

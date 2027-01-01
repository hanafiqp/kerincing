// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-play-simple",
  label: "Laptop play simple",
  group: "Device actions",
  story: "Laptop hops, play pops",
  color: "#5B6CFF",
  accent: "#2FC274",
  body: "metal",
  size: 1.2,
  simple: "laptop-play",
  line: `<g data-part="base"><path class="s n" d="M25.69 27.56 L10.88 27.56 L9.97 27.44 L9.53 27.29 L9.12 27.09 L8.39 26.53 L7.83 25.8 L7.63 25.39 L7.39 24.5 L7.36 11.28 L7.48 10.37 L7.83 9.52 L8.39 8.79 L8.74 8.49 L9.53 8.03 L10.42 7.79 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.47 8.03 L32.88 8.23 L33.61 8.79 L34.17 9.52 L34.37 9.93 L34.61 10.82 L34.64 23.55 L33.34 23.16 L32 23.03 L31.55 23.02 L29.84 23.38 L28.31 24.19 L27.32 25.03 L26.56 26.08 L26.15 26.86 L26.05 27.31 Z"/><path d="M25.62 27.56 L10.64 27.55 L9.93 27.43 L9.26 27.17 L8.66 26.77 L8.15 26.26 L7.75 25.66 L7.56 25.22 L7.43 24.76 L7.37 24.28 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.75 9.66 L8 9.25 L8.31 8.88 L8.66 8.55 L9.05 8.27 L9.48 8.05 L10.16 7.83 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.07 7.89 L32.52 8.05 L32.95 8.27 L33.52 8.71 L34 9.25 L34.35 9.88 L34.51 10.33 L34.61 10.8 L34.64 11.28 L34.64 23.55"/><path d="M3.84 34.6 L25.48 34.6"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "play", delay: 150}],
};

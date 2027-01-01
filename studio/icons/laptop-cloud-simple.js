// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-cloud-simple",
  label: "Laptop cloud simple",
  group: "Screens",
  story: "Laptop hops, cloud drifts",
  color: "#5B6CFF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.2,
  simple: "laptop-cloud",
  line: `<g data-part="base"><path class="s n" d="M27.66 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L8.09 26.18 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.53 8.03 L10.42 7.79 L10.88 7.76 L31.12 7.76 L32.03 7.88 L32.88 8.23 L33.61 8.79 L33.91 9.14 L34.37 9.93 L34.61 10.82 L34.64 11.28 L34.64 24.04 L33.11 24.43 L32.84 24.62 L30.81 25.47 L30.27 25.78 L30.05 26.02 L29.03 26.74 L28.09 27.55 Z"/><path d="M27.87 27.56 L10.64 27.55 L9.93 27.43 L9.48 27.27 L8.85 26.92 L8.31 26.44 L8 26.07 L7.65 25.44 L7.49 24.99 L7.37 24.28 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.75 9.66 L8 9.25 L8.31 8.88 L8.66 8.55 L9.26 8.15 L9.93 7.89 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.07 7.89 L32.52 8.05 L32.95 8.27 L33.52 8.71 L34 9.25 L34.35 9.88 L34.51 10.33 L34.61 10.8 L34.64 11.28 L34.64 24.04"/><path d="M3.84 34.6 L21.75 34.6"/></g><g data-part="mark"><path class="s ac" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/><g data-part="mark"><path class="i" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "wind", delay: 150}],
};

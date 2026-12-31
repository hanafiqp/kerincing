// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-heart-simple",
  label: "Laptop heart simple",
  group: "Device actions",
  story: "Laptop hops, heart beats",
  color: "#5B6CFF",
  accent: "#FF5C93",
  body: "metal",
  size: 1.2,
  simple: "laptop-heart",
  line: `<g data-part="base"><path class="s n" d="M26.18 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L8.09 26.18 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.97 7.88 L10.42 7.79 L31.12 7.76 L32.03 7.88 L32.88 8.23 L33.61 8.79 L33.91 9.14 L34.37 9.93 L34.61 10.82 L34.64 11.28 L34.61 24.5 L34.33 24.91 L32.57 24.92 L32.24 25.02 L31.51 25.08 L29.77 25.58 L28.13 26.4 L27.55 26.85 L27.21 27.02 L26.67 27.52 Z"/><path d="M26.37 27.56 L10.64 27.55 L9.93 27.43 L9.26 27.17 L8.66 26.77 L8.15 26.26 L7.75 25.66 L7.56 25.22 L7.43 24.76 L7.37 24.28 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.75 9.66 L8.15 9.06 L8.48 8.71 L8.85 8.4 L9.26 8.15 L9.7 7.96 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.3 7.96 L32.74 8.15 L33.15 8.4 L33.69 8.88 L34.13 9.45 L34.35 9.88 L34.51 10.33 L34.63 11.04 L34.64 24.04 L34.57 24.76"/><path d="M3.84 34.6 L22.99 34.6"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

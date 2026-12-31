// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-code-simple",
  label: "Laptop code simple",
  group: "Device actions",
  story: "Laptop hops, brackets type",
  color: "#5B6CFF",
  accent: "#B98CFF",
  body: "metal",
  size: 1.2,
  simple: "laptop-code",
  line: `<g data-part="base"><path class="s n" d="M27.66 27.56 L10.42 27.53 L9.97 27.44 L9.12 27.09 L8.39 26.53 L8.09 26.18 L7.63 25.39 L7.39 24.5 L7.36 24.04 L7.39 10.82 L7.63 9.93 L7.83 9.52 L8.39 8.79 L9.12 8.23 L9.97 7.88 L10.42 7.79 L31.12 7.76 L32.03 7.88 L32.47 8.03 L32.88 8.23 L33.61 8.79 L34.17 9.52 L34.37 9.93 L34.61 10.82 L34.64 11.28 L34.64 24.04 L34.52 24.95 L34.27 25.17 L32.77 25.12 L32.49 25.21 L31.87 25.22 L30.42 25.67 L28.89 26.65 L28.02 27.49 Z"/><path d="M27.87 27.56 L10.64 27.55 L9.93 27.43 L9.48 27.27 L8.85 26.92 L8.31 26.44 L8 26.07 L7.65 25.44 L7.49 24.99 L7.37 24.28 L7.37 11.04 L7.43 10.56 L7.56 10.1 L7.75 9.66 L8.15 9.06 L8.48 8.71 L8.85 8.4 L9.26 8.15 L9.7 7.96 L10.4 7.79 L10.88 7.76 L31.12 7.76 L31.6 7.79 L32.3 7.96 L32.74 8.15 L33.15 8.4 L33.69 8.88 L34.13 9.45 L34.35 9.88 L34.51 10.33 L34.63 11.04 L34.64 24.04 L34.61 24.52 L34.51 24.99"/><path d="M3.84 34.6 L22.24 34.6"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z"/><path class="i" d="M3.84 34.6 H38.16"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.88 7.76 H31.12 A3.52 3.52 0 0 1 34.64 11.28 V24.04 A3.52 3.52 0 0 1 31.12 27.56 H10.88 A3.52 3.52 0 0 1 7.36 24.04 V11.28 A3.52 3.52 0 0 1 10.88 7.76 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M3.84 34.6 H38.16" fill="none" stroke="#5B6CFF"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "typing", part: "base"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};

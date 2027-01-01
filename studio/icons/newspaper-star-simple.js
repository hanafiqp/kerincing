// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-star-simple",
  label: "Newspaper star simple",
  group: "Reading & notes",
  story: "Pages rustle, star twirls",
  color: "#3F7BF2",
  accent: "#FFC83D",
  body: "paper",
  size: 0.5,
  simple: "newspaper-star",
  line: `<g data-part="base"><path class="s n" d="M29.8 27.44 L29.77 11.26 L29.53 10.37 L29.33 9.96 L28.77 9.23 L28.42 8.93 L27.63 8.47 L27.19 8.32 L26.28 8.2 L9.1 8.23 L8.65 8.32 L7.8 8.67 L7.07 9.23 L6.51 9.96 L6.16 10.81 L6.04 11.72 L6.07 32.45 L6.15 32.94 L6.48 33.87 L7 34.7 L7.7 35.4 L8.53 35.92 L9.46 36.25 L9.95 36.33 L21.88 36.36 L22.31 35.83 L22.15 34.21 L22.62 32.12 L23.06 31.13 L23.75 30.28 L25.01 29.22 L25.45 28.91 L25.97 28.68 L27.02 28.3 L29.67 27.93 Z"/><path d="M29.8 27.62 L29.79 11.48 L29.67 10.77 L29.41 10.1 L29.01 9.5 L28.5 8.99 L27.9 8.59 L27.46 8.4 L27 8.27 L26.52 8.21 L9.56 8.2 L8.84 8.27 L8.16 8.49 L7.53 8.84 L6.99 9.32 L6.55 9.89 L6.24 10.54 L6.07 11.24 L6.04 11.72 L6.04 31.96 L6.15 32.94 L6.29 33.41 L6.59 34.09 L7.16 34.89 L7.89 35.55 L8.76 36.03 L9.7 36.3 L10.44 36.36 L22.13 36.36 M29.8 17 L36.84 17 L36.84 22.2"/><path d="M13.08 16.12 h9.68 M13.08 22.72 h9.68 M13.08 29.32 h5.28"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88"/><path class="i" d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0"/><path class="ko i" d="M13.08 16.12 h9.68"/><path class="ko i" d="M13.08 22.72 h9.68"/><path class="ko i" d="M13.08 29.32 h5.28"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0" fill="none" stroke="#3F7BF2"/><path d="M13.08 16.12 h9.68" fill="none" stroke="#fff"/><path d="M13.08 22.72 h9.68" fill="none" stroke="#fff"/><path d="M13.08 29.32 h5.28" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

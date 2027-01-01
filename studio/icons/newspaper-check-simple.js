// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-check-simple",
  label: "Newspaper check simple",
  group: "Orders & delivery",
  story: "Pages rustle, check lands",
  color: "#3F7BF2",
  accent: "#2FC274",
  body: "paper",
  size: 0.5,
  simple: "newspaper-check",
  line: `<g data-part="base"><path class="s n" d="M29.8 30.38 L29.8 11.72 L29.68 10.81 L29.53 10.37 L29.07 9.58 L28.77 9.23 L28.04 8.67 L27.63 8.47 L27.19 8.32 L26.28 8.2 L9.56 8.2 L8.65 8.32 L7.8 8.67 L7.07 9.23 L6.77 9.58 L6.31 10.37 L6.07 11.26 L6.04 11.72 L6.04 31.96 L6.15 32.94 L6.48 33.87 L7 34.7 L7.33 35.07 L7.7 35.4 L8.53 35.92 L9.46 36.25 L9.95 36.33 L22.87 36.36 L23.22 35.98 L23.39 35.22 L24.05 33.79 L24.43 33.12 L24.95 32.53 L25.9 31.79 L26.9 31.18 L28.42 30.7 L29.65 30.61 Z"/><path d="M29.8 30.6 L29.79 11.48 L29.67 10.77 L29.41 10.1 L29.01 9.5 L28.68 9.15 L28.11 8.71 L27.46 8.4 L26.76 8.23 L26.28 8.2 L9.32 8.21 L8.84 8.27 L8.16 8.49 L7.73 8.71 L7.34 8.99 L6.83 9.5 L6.43 10.1 L6.17 10.77 L6.07 11.24 L6.04 11.72 L6.04 31.96 L6.15 32.94 L6.29 33.41 L6.59 34.09 L7.16 34.89 L7.51 35.24 L8.1 35.69 L8.99 36.11 L9.95 36.33 L23.12 36.36 M29.8 17 L36.84 17 L36.84 29.38"/><path d="M13.08 16.12 h9.68 M13.08 22.72 h9.68 M13.08 29.32 h5.28"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88"/><path class="i" d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0"/><path class="ko i" d="M13.08 16.12 h9.68"/><path class="ko i" d="M13.08 22.72 h9.68"/><path class="ko i" d="M13.08 29.32 h5.28"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0" fill="none" stroke="#3F7BF2"/><path d="M13.08 16.12 h9.68" fill="none" stroke="#fff"/><path d="M13.08 22.72 h9.68" fill="none" stroke="#fff"/><path d="M13.08 29.32 h5.28" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

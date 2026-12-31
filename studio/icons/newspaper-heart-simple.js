// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newspaper-heart-simple",
  label: "Newspaper heart simple",
  group: "Reading & notes",
  story: "Pages rustle, heart beats",
  color: "#3F7BF2",
  accent: "#FF5C93",
  body: "paper",
  size: 0.5,
  simple: "newspaper-heart",
  line: `<g data-part="base"><path class="s n" d="M29.8 25.47 L29.77 11.26 L29.53 10.37 L29.33 9.96 L28.77 9.23 L28.42 8.93 L27.63 8.47 L27.19 8.32 L26.28 8.2 L9.56 8.2 L8.65 8.32 L7.8 8.67 L7.42 8.93 L7.07 9.23 L6.51 9.96 L6.16 10.81 L6.04 11.72 L6.04 31.96 L6.15 32.94 L6.48 33.87 L7 34.7 L7.7 35.4 L8.53 35.92 L9.46 36.25 L9.95 36.33 L22.87 36.36 L23.1 35.32 L23.17 33.68 L23.42 32.62 L23.76 31.58 L24.47 30.08 L25.79 28.3 L27.43 26.83 L28.36 26.24 L29.37 25.81 Z"/><path d="M29.8 25.39 L29.79 11.48 L29.67 10.77 L29.41 10.1 L29.01 9.5 L28.68 9.15 L28.31 8.84 L27.9 8.59 L27.46 8.4 L26.76 8.23 L26.28 8.2 L9.32 8.21 L8.84 8.27 L8.38 8.4 L7.73 8.71 L7.34 8.99 L6.99 9.32 L6.55 9.89 L6.33 10.32 L6.17 10.77 L6.07 11.24 L6.04 11.72 L6.04 31.96 L6.1 32.7 L6.21 33.18 L6.48 33.87 L6.71 34.3 L7.33 35.07 L8.1 35.69 L8.99 36.11 L9.95 36.33 L22.87 36.36 M29.8 17 L36.84 17 L36.84 24.92"/><path d="M13.08 16.12 h9.68 M13.08 22.72 h9.68 M13.08 29.32 h5.28"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88"/><path class="i" d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0"/><path class="ko i" d="M13.08 16.12 h9.68"/><path class="ko i" d="M13.08 22.72 h9.68"/><path class="ko i" d="M13.08 29.32 h5.28"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M29.8 32.84 V11.72 a3.52 3.52 0 0 0 -3.52 -3.52 H9.56 a3.52 3.52 0 0 0 -3.52 3.52 v20.24 a4.4 4.4 0 0 0 4.4 4.4 h22.88" fill="#3F7BF2" stroke="#3F7BF2"/><path d="M29.8 17 h7.04 v15.84 a3.52 3.52 0 0 1 -7.04 0" fill="none" stroke="#3F7BF2"/><path d="M13.08 16.12 h9.68" fill="none" stroke="#fff"/><path d="M13.08 22.72 h9.68" fill="none" stroke="#fff"/><path d="M13.08 29.32 h5.28" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

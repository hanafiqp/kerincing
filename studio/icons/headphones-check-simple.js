// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-check-simple",
  label: "Headphones check simple",
  group: "Device actions",
  story: "Headphones nod, check lands",
  color: "#C026D3",
  accent: "#2FC274",
  body: "plastic",
  size: 0.5,
  simple: "headphones-check",
  line: `<g data-part="base"><path class="s n" d="M29.8 30.4 L29.83 27.1 L30.07 26.21 L30.27 25.8 L30.83 25.07 L31.56 24.51 L31.97 24.31 L32.86 24.07 L34.66 24.07 L35.55 24.31 L36.34 24.77 L36.69 25.07 L36.99 25.42 L37.45 26.21 L37.69 27.1 L37.72 28.03 L37.29 28.99 L36.41 29.95 L34.21 32.64 L32.71 31.47 L31.68 31.01 L30.63 30.75 Z"/><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 L4.29 21.78 L4.37 20.54 L4.59 19.06 L5.02 17.37 L5.61 15.74 L6.38 14.17 L7.44 12.49 L8.54 11.14 L9.95 9.73 L11.52 8.51 L13.22 7.48 L15.04 6.66 L16.93 6.06 L18.89 5.69 L20.88 5.56 L22.86 5.66 L24.82 6 L26.73 6.57 L28.56 7.37 L30.07 8.23 L31.67 9.41 L33.13 10.77 L34.41 12.29 L35.38 13.74 L36.29 15.51 L36.91 17.14 L37.36 18.82 L37.57 20.05 L37.7 21.53 L37.72 28.19"/><path d="M29.8 30.52 L29.81 27.32 L29.93 26.61 L30.09 26.16 L30.31 25.73 L30.59 25.34 L31.1 24.83 L31.7 24.43 L32.37 24.17 L33.08 24.05 L34.68 24.07 L35.15 24.17 L35.6 24.33 L36.03 24.55 L36.42 24.83 L36.77 25.16 L37.08 25.53 L37.33 25.94 L37.52 26.38 L37.69 27.08 L37.72 28.3"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

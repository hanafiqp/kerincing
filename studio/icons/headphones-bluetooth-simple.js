// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-bluetooth-simple",
  label: "Headphones bluetooth simple",
  group: "Device actions",
  story: "Headphones nod, rune pulses",
  color: "#C026D3",
  accent: "#3F9BFF",
  body: "plastic",
  size: 0.5,
  simple: "headphones-bluetooth",
  line: `<g data-part="base"><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 L4.29 21.78 L4.37 20.54 L4.5 19.55 L4.81 18.09 L5.25 16.67 L5.92 15.06 L6.62 13.74 L7.59 12.29 L8.7 10.95 L9.95 9.73 L11.31 8.65 L12.78 7.72 L14.34 6.94 L15.74 6.41 L17.42 5.95 L19.14 5.66 L20.88 5.56 L22.86 5.66 L24.58 5.95 L26.26 6.41 L28.11 7.15 L29.65 7.97 L31.09 8.95 L32.42 10.07 L33.79 11.51 L34.84 12.9 L35.74 14.39 L36.48 15.97 L37.12 17.85 L37.5 19.55 L37.69 21.28"/></g><g data-part="mark"><path class="liq" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/><g data-part="mark"><path class="i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150}],
};

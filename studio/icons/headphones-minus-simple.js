// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-minus-simple",
  label: "Headphones minus simple",
  group: "Sound actions",
  story: "Headphones nod, minus slides",
  color: "#C026D3",
  accent: "#FF8F4A",
  body: "plastic",
  size: 0.5,
  simple: "headphones-minus",
  line: `<g data-part="base"><path class="s n" d="M29.8 29.93 L29.8 27.56 L29.92 26.65 L30.27 25.8 L30.83 25.07 L31.56 24.51 L32.41 24.16 L33.32 24.04 L34.66 24.07 L35.11 24.16 L35.55 24.31 L36.34 24.77 L36.99 25.42 L37.45 26.21 L37.69 27.1 L37.72 29.93 L37.42 30.17 L36.42 30.1 L34.91 30.2 L33.16 30.12 L30.53 30.17 Z"/><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/><path d="M29.8 30.02 L29.83 27.08 L30 26.38 L30.31 25.73 L30.59 25.34 L30.92 24.99 L31.29 24.68 L31.7 24.43 L32.37 24.17 L32.84 24.07 L33.32 24.04 L34.68 24.07 L35.15 24.17 L35.6 24.33 L36.03 24.55 L36.42 24.83 L36.77 25.16 L37.08 25.53 L37.33 25.94 L37.52 26.38 L37.69 27.08 L37.72 30.02"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

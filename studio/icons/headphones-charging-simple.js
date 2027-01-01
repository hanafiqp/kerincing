// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-charging-simple",
  label: "Headphones charging simple",
  group: "Sound actions",
  story: "Headphones nod, bolt zaps",
  color: "#C026D3",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.5,
  simple: "headphones-charging",
  line: `<g data-part="base"><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 L4.29 21.78 L4.37 20.54 L4.5 19.55 L4.81 18.09 L5.25 16.67 L5.92 15.06 L6.62 13.74 L7.59 12.29 L8.7 10.95 L9.95 9.73 L11.31 8.65 L12.78 7.72 L14.34 6.94 L15.98 6.33 L17.66 5.9 L19.38 5.64 L21.12 5.56 L22.86 5.66 L24.82 6 L26.5 6.49 L28.11 7.15 L29.65 7.97 L31.29 9.1 L32.78 10.41 L33.95 11.7 L34.98 13.11 L35.86 14.61 L36.58 16.2 L37.19 18.09 L37.54 19.8 L37.7 21.53"/><path d="M29.8 28.79 L29.81 27.32 L29.87 26.84 L30 26.38 L30.19 25.94 L30.59 25.34 L31.1 24.83 L31.49 24.55 L31.92 24.33 L32.37 24.17 L32.84 24.07 L33.76 24.04"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};

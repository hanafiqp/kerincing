// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-plus-simple",
  label: "Headphones plus simple",
  group: "Device actions",
  story: "Headphones nod, plus spins in",
  color: "#C026D3",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.5,
  simple: "headphones-plus",
  line: `<g data-part="base"><path class="s" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path d="M4.28 28.44 L4.29 21.78 L4.37 20.54 L4.5 19.55 L4.81 18.09 L5.34 16.43 L6.03 14.83 L6.75 13.53 L7.74 12.09 L8.87 10.77 L10.14 9.57 L11.72 8.37 L13.22 7.48 L14.8 6.75 L16.69 6.12 L18.4 5.76 L20.38 5.57 L22.12 5.6 L24.09 5.85 L25.79 6.26 L27.43 6.84 L29 7.6 L30.48 8.51 L32.05 9.73 L33.46 11.14 L34.56 12.49 L35.62 14.17 L36.39 15.74 L36.98 17.37 L37.45 19.31 L37.67 21.04 L37.72 23.02"/><path d="M29.8 30.02 L29.81 27.32 L29.93 26.61 L30.19 25.94 L30.59 25.34 L30.92 24.99 L31.29 24.68 L31.7 24.43 L32.14 24.24 L32.6 24.11 L33.08 24.05"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z"/><path class="b" d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z"/><path class="i" d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M33.32 24.04 H34.2 A3.52 3.52 0 0 1 37.72 27.56 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H33.32 A3.52 3.52 0 0 1 29.8 33.72 V27.56 A3.52 3.52 0 0 1 33.32 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M7.8 24.04 H8.68 A3.52 3.52 0 0 1 12.2 27.56 V33.72 A3.52 3.52 0 0 1 8.68 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V27.56 A3.52 3.52 0 0 1 7.8 24.04 Z" fill="#C026D3" stroke="#C026D3"/><path d="M4.28 28.44 V22.28 A16.72 16.72 0 0 1 37.72 22.28 V28.44" fill="none" stroke="#C026D3"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

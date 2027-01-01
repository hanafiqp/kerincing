// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-plug-simple",
  label: "Home plug simple",
  group: "Home actions",
  story: "Door knocks, plug goes in",
  color: "#FF8A3D",
  accent: "#2FC274",
  body: "wood",
  size: 2.4,
  simple: "home-plug",
  line: `<g data-part="base"><path class="s n" d="M32.44 21.99 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.52 36.8 L23.99 36.8 L24.42 36.17 L24.42 33.58 L24.64 32.27 L24.99 30.97 L25.66 29.8 L26.61 28.84 L26.81 28.13 L26.92 27.29 L27.46 25.72 L28.33 24.34 L29.49 23.2 L30.91 22.45 L31.69 22.27 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.32 35.17 L10.81 35.73 L11.19 36.04 L11.61 36.31 L12.3 36.61 L13.02 36.77 L24.24 36.8 M32.44 21.99 L32.44 16.56"/><path d="M17.04 36.8 L17.05 27.31 L17.26 26.61 L17.52 26.19 L17.87 25.84 L18.51 25.48 L19.24 25.36 L23.01 25.37 L23.49 25.48 L23.93 25.7 L24.48 26.19 L24.74 26.61 L24.9 27.07 L24.96 27.56 L24.96 30.81"/></g><g data-part="mark"><path class="s ac" d="M30.8 33.6 H42.2 V36 A5.7 5.7 0 0 1 30.8 36 Z"/><path class="liq" d="M33.2 28.4 V33.6 M39.8 28.4 V33.6 M36.5 41.7 V45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M30.8 33.6 H42.2 V36 A5.7 5.7 0 0 1 30.8 36 Z"/><path class="gap i" d="M33.2 28.4 V33.6"/><path class="gap i" d="M39.8 28.4 V33.6"/><path class="gap i" d="M36.5 41.7 V45.2"/><g data-part="mark"><path class="i" d="M30.8 33.6 H42.2 V36 A5.7 5.7 0 0 1 30.8 36 Z"/><path class="i" d="M33.2 28.4 V33.6"/><path class="i" d="M39.8 28.4 V33.6"/><path class="i" d="M36.5 41.7 V45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M30.8 33.6 H42.2 V36 A5.7 5.7 0 0 1 30.8 36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33.2 28.4 V33.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.8 28.4 V33.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 41.7 V45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.8 33.6 H42.2 V36 A5.7 5.7 0 0 1 30.8 36 Z" fill="none" stroke="#2FC274"/><path d="M33.2 28.4 V33.6" fill="none" stroke="#2FC274"/><path d="M39.8 28.4 V33.6" fill="none" stroke="#2FC274"/><path d="M36.5 41.7 V45.2" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "connect", delay: 150}],
};

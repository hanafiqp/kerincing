// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-drop-simple",
  label: "Home drop simple",
  group: "Home actions",
  story: "Door knocks, drop falls",
  color: "#FF8A3D",
  accent: "#3F9BFF",
  body: "wood",
  size: 2.4,
  simple: "home-drop",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.97 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L12.12 36.54 L12.57 36.68 L13.52 36.8 L23.49 36.8 L23.91 36.14 L24.22 34.87 L24.66 33.65 L25.44 31.93 L26.39 30.33 L27.82 28.31 L31.88 23.59 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.32 35.17 L10.81 35.73 L11.19 36.04 L11.61 36.31 L12.3 36.61 L13.02 36.77 L23.74 36.8 M32.44 22.97 L32.44 16.56"/><path d="M17.04 36.8 L17.05 27.31 L17.26 26.61 L17.52 26.19 L17.87 25.84 L18.29 25.58 L18.75 25.42 L19.24 25.36 L23.01 25.37 L23.71 25.58 L24.32 26 L24.74 26.61 L24.95 27.31 L24.96 32.8"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 C39.8 31.8 43 35 43 38.7 A6.5 6.5 0 0 1 30 38.7 C30 35 33.2 31.8 36.5 28 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M36.5 28 C39.8 31.8 43 35 43 38.7 A6.5 6.5 0 0 1 30 38.7 C30 35 33.2 31.8 36.5 28 Z"/><g data-part="mark"><path class="i" d="M36.5 28 C39.8 31.8 43 35 43 38.7 A6.5 6.5 0 0 1 30 38.7 C30 35 33.2 31.8 36.5 28 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M36.5 28 C39.8 31.8 43 35 43 38.7 A6.5 6.5 0 0 1 30 38.7 C30 35 33.2 31.8 36.5 28 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 C39.8 31.8 43 35 43 38.7 A6.5 6.5 0 0 1 30 38.7 C30 35 33.2 31.8 36.5 28 Z" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {part: "mark", verb: "slide", by: [0, 2.8], hold: 70, sfx: "drip", delay: 150}],
};

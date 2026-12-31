// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-flame-simple",
  label: "Home flame simple",
  group: "Home actions",
  story: "Door knocks, flame flickers",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "wood",
  size: 2.4,
  simple: "home-flame",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.48 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.52 36.8 L23.49 36.8 L23.91 36.14 L24.76 33.65 L25.64 31.98 L26.36 30.97 L27.98 29.18 L28.86 28.41 L29.37 28.1 L29.62 26.4 L30.25 24.86 L30.71 24.19 L31.84 23.08 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.32 35.17 L10.81 35.73 L11.19 36.04 L11.61 36.31 L12.3 36.61 L13.02 36.77 L23.74 36.8 M32.44 22.48 L32.44 16.56"/><path d="M17.04 36.8 L17.05 27.31 L17.26 26.61 L17.52 26.19 L17.87 25.84 L18.29 25.58 L18.75 25.42 L19.24 25.36 L23.01 25.37 L23.71 25.58 L24.13 25.84 L24.48 26.19 L24.74 26.61 L24.95 27.31 L24.96 33.05"/></g><g data-part="mark"><path class="s ac" d="M35.8 28 C36.4 31.4 43 33.4 43 38.8 C43 42.6 40.2 45.2 36.5 45.2 S30 42.6 30 38.8 C30 36.6 31.2 34.8 32.6 33.6 C33.4 34.8 34 35 34.6 35 C35.8 33 36 30.6 35.8 28 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M35.8 28 C36.4 31.4 43 33.4 43 38.8 C43 42.6 40.2 45.2 36.5 45.2 S30 42.6 30 38.8 C30 36.6 31.2 34.8 32.6 33.6 C33.4 34.8 34 35 34.6 35 C35.8 33 36 30.6 35.8 28 Z"/><g data-part="mark"><path class="i" d="M35.8 28 C36.4 31.4 43 33.4 43 38.8 C43 42.6 40.2 45.2 36.5 45.2 S30 42.6 30 38.8 C30 36.6 31.2 34.8 32.6 33.6 C33.4 34.8 34 35 34.6 35 C35.8 33 36 30.6 35.8 28 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M35.8 28 C36.4 31.4 43 33.4 43 38.8 C43 42.6 40.2 45.2 36.5 45.2 S30 42.6 30 38.8 C30 36.6 31.2 34.8 32.6 33.6 C33.4 34.8 34 35 34.6 35 C35.8 33 36 30.6 35.8 28 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.8 28 C36.4 31.4 43 33.4 43 38.8 C43 42.6 40.2 45.2 36.5 45.2 S30 42.6 30 38.8 C30 36.6 31.2 34.8 32.6 33.6 C33.4 34.8 34 35 34.6 35 C35.8 33 36 30.6 35.8 28 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "fire", beats: 2, gap: 150, delay: 150}],
};

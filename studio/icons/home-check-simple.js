// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-check-simple",
  label: "Home check simple",
  group: "Basic places & time",
  story: "Door knocks, check lands",
  color: "#FF8A3D",
  accent: "#2FC274",
  body: "wood",
  size: 2.4,
  simple: "home-check",
  line: `<g data-part="base"><path class="s n" d="M32.44 30.87 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.26 35.09 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.52 36.8 L22.99 36.8 L23.21 36.28 L23.24 35.77 L23.55 34.77 L23.73 34.29 L24.25 33.39 L25.28 32.21 L26.12 31.58 L27.06 31.1 L28.1 30.79 L29.2 30.67 L30.27 30.68 L31.35 30.89 L32.42 31.31 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.18 34.96 L10.63 35.55 L11 35.89 L11.4 36.18 L12.06 36.52 L12.54 36.68 L13.02 36.77 L22.99 36.8 M32.44 31.11 L32.44 16.56"/><path d="M17.04 36.8 L17.05 27.31 L17.16 26.83 L17.38 26.39 L17.68 26 L18.07 25.7 L18.51 25.48 L18.99 25.37 L22.76 25.36 L23.25 25.42 L23.71 25.58 L24.32 26 L24.74 26.61 L24.95 27.31 L24.96 32.3"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

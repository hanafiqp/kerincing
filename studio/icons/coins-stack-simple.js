// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-simple",
  label: "Coins stack simple",
  group: "Money",
  story: "Folds and springs back, then slides out and back",
  color: "#FFBE2E",
  accent: "#FF8A3D",
  body: "metal",
  size: 0.6,
  simple: "coins-stack",
  line: `<g data-part="right"><path class="s" d="M36.86 18.95 L38.08 19.81 L39.19 20.81 L40.19 21.92 L40.91 22.93 L41.65 24.23 L42.23 25.61 L42.66 27.04 L42.91 28.51 L43 30 L42.91 31.49 L42.66 32.96 L42.23 34.39 L41.65 35.77 L40.91 37.07 L40.03 38.27 L39.19 39.19 L38.27 40.03 L37.07 40.91 L35.77 41.65 L34.39 42.23 L32.96 42.66 L31.49 42.91 L30 43 L28.51 42.91 L27.04 42.66 L25.61 42.23 L24.46 41.76 L23.14 41.05 L21.92 40.19 L20.81 39.19 L19.81 38.08 L18.95 36.86"/></g><g data-part="left"><path class="s" d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z"/></g>`,
  glyph: `<g data-part="right"><path class="b" d="M43 30 A13 13 0 0 1 30 43 A13 13 0 0 1 17 30 A13 13 0 0 1 30 17 A13 13 0 0 1 43 30 Z"/><path class="gap b" d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z"/></g><g data-part="left"><path class="b" d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="right"><path d="M43 30 A13 13 0 0 1 30 43 A13 13 0 0 1 17 30 A13 13 0 0 1 30 17 A13 13 0 0 1 43 30 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/></g><g data-part="left"><path d="M31 18 A13 13 0 0 1 18 31 A13 13 0 0 1 5 18 A13 13 0 0 1 18 5 A13 13 0 0 1 31 18 Z" fill="#FFBE2E" stroke="#FFBE2E"/></g></g></svg>`,
  parts: {right: null, left: null},
  motion: [{verb: "open", part: "left", hinge: [18, 18], mode: "fold", axis: "x", fold: 0.55, hold: 60, sfx: "coin"}, {verb: "slide", part: "right", by: [1, 1], hold: 60, delay: 110, sfx: "none"}],
};

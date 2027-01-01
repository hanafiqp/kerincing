// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-check-simple",
  label: "Fuel pump check simple",
  group: "Stock & transport actions",
  story: "Pump runs, check lands",
  color: "#2DBE6C",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-check",
  line: `<g data-part="base"><path class="s n" d="M22.96 37.68 L7.8 37.68 L7.8 9.08 L7.92 8.13 L8.25 7.24 L8.8 6.45 L9.51 5.82 L10.36 5.38 L11.28 5.15 L20.47 5.12 L21.92 5.15 L22.39 5.24 L23.28 5.57 L23.69 5.82 L24.4 6.45 L24.95 7.24 L25.28 8.13 L25.4 9.08 L25.4 31.76 L25.28 32.23 L24.08 33.64 L23.58 34.57 L23.23 35.83 L23.12 37.41 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.92 8.1 L8.08 7.62 L8.42 6.96 L8.71 6.56 L9.05 6.19 L9.43 5.88 L10.07 5.5 L10.54 5.31 L11.02 5.19 L11.76 5.12 L21.94 5.15 L22.42 5.24 L22.9 5.4 L23.35 5.61 L23.77 5.88 L24.15 6.19 L24.49 6.56 L24.91 7.17 L25.12 7.62 L25.28 8.1 L25.37 8.58 L25.4 9.08 L25.4 31.96 M3.84 37.68 L22.92 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.6 23.16 L28.32 23.25 L28.78 23.39 L29.21 23.61 L29.78 24.06 L30.09 24.43 L30.45 25.06 L30.64 25.76 L30.68 26.24 L30.69 29.57 L30.82 30.29 L30.98 30.75 M37.72 28.33 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

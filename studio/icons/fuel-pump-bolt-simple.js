// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-bolt-simple",
  label: "Fuel pump bolt simple",
  group: "Stock & transport actions",
  story: "Pump runs, bolt zaps",
  color: "#2DBE6C",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-bolt",
  line: `<g data-part="base"><path class="s n" d="M24.91 37.68 L7.8 37.68 L7.83 8.6 L8.06 7.68 L8.5 6.83 L9.13 6.12 L9.51 5.82 L10.36 5.38 L10.81 5.24 L11.76 5.12 L21.92 5.15 L22.84 5.38 L23.69 5.82 L24.4 6.45 L24.95 7.24 L25.28 8.13 L25.4 9.08 L25.4 34.72 L25.3 36.71 L25.2 36.83 L25.22 37.3 L25.34 37.52 Z"/><path d="M7.8 37.68 L7.8 9.08 L7.83 8.58 L7.92 8.1 L8.18 7.39 L8.56 6.75 L9.05 6.19 L9.43 5.88 L10.07 5.5 L10.78 5.24 L11.26 5.15 L21.44 5.12 L22.18 5.19 L22.9 5.4 L23.35 5.61 L23.77 5.88 L24.15 6.19 L24.49 6.56 L24.78 6.96 L25.02 7.39 L25.21 7.86 L25.33 8.34 L25.4 9.08 L25.4 35.19 M3.84 37.68 L25.15 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.6 23.16 L28.08 23.2 L28.78 23.39 L29.21 23.61 L29.6 23.9 L30.09 24.43 L30.34 24.84 L30.53 25.29 L30.67 26 L30.68 27.66 M37.72 21.63 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};

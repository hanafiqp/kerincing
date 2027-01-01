// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-plus-simple",
  label: "Fuel pump plus simple",
  group: "Stock & transport actions",
  story: "Pump runs, plus spins in",
  color: "#2DBE6C",
  accent: "#5B7CFF",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-plus",
  line: `<g data-part="base"><path class="s n" d="M22.96 37.68 L7.8 37.68 L7.8 9.08 L7.92 8.13 L8.06 7.68 L8.25 7.24 L8.8 6.45 L9.51 5.82 L9.92 5.57 L10.81 5.24 L11.28 5.15 L21.44 5.12 L22.39 5.24 L23.28 5.57 L23.69 5.82 L24.4 6.45 L24.95 7.24 L25.28 8.13 L25.4 9.08 L25.4 31.27 L25.25 31.77 L24.52 32.61 L23.84 33.54 L23.44 34.59 L23.24 35.41 L23.23 37.37 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.92 8.1 L8.08 7.62 L8.42 6.96 L8.71 6.56 L9.05 6.19 L9.43 5.88 L10.07 5.5 L10.54 5.31 L11.02 5.19 L11.76 5.12 L21.94 5.15 L22.42 5.24 L22.9 5.4 L23.35 5.61 L23.77 5.88 L24.15 6.19 L24.49 6.56 L24.91 7.17 L25.12 7.62 L25.28 8.1 L25.37 8.58 L25.4 9.08 L25.4 31.46 M3.84 37.68 L23.17 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.6 23.16 L28.08 23.2 L28.78 23.39 L29.41 23.75 L29.94 24.24 L30.23 24.63 L30.45 25.06 L30.64 25.76 L30.68 26.71 M37.72 23.12 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

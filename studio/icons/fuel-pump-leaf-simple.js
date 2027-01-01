// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-leaf-simple",
  label: "Fuel pump leaf simple",
  group: "Stock & transport actions",
  story: "Pump runs, leaf flutters",
  color: "#2DBE6C",
  accent: "#FFC83D",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-leaf",
  line: `<g data-part="base"><path class="s n" d="M22.96 37.68 L7.8 37.68 L7.8 9.08 L7.92 8.13 L8.25 7.24 L8.8 6.45 L9.51 5.82 L9.92 5.57 L10.81 5.24 L11.76 5.12 L21.92 5.15 L22.84 5.38 L23.69 5.82 L24.4 6.45 L24.7 6.83 L25.14 7.68 L25.37 8.6 L25.4 9.08 L25.4 30.28 L25.33 30.95 L24.84 31.72 L24.13 33.72 L23.96 33.99 L23.74 35.2 L23.6 35.49 L23.43 37.34 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.92 8.1 L8.08 7.62 L8.29 7.17 L8.56 6.75 L8.87 6.37 L9.43 5.88 L9.85 5.61 L10.3 5.4 L11.02 5.19 L11.76 5.12 L21.94 5.15 L22.42 5.24 L22.9 5.4 L23.56 5.74 L24.15 6.19 L24.49 6.56 L24.78 6.96 L25.02 7.39 L25.21 7.86 L25.37 8.58 L25.4 9.08 L25.4 30.47 M3.84 37.68 L23.17 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.84 23.17 L28.32 23.25 L28.78 23.39 L29.41 23.75 L29.94 24.24 L30.34 24.84 L30.59 25.52 M37.72 22.87 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="s ac" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="liq" d="M28.4 45 L36.8 36.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap b" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="gap i" d="M28.4 45 L36.8 36.4"/><g data-part="mark"><path class="i" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="i" d="M28.4 45 L36.8 36.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="none" stroke="#FFC83D"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150}],
};

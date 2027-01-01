// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-clock-simple",
  label: "Fuel pump clock simple",
  group: "Stock & transport actions",
  story: "Pump runs, hands tick",
  color: "#2DBE6C",
  accent: "#B98CFF",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-clock",
  line: `<g data-part="base"><path class="s n" d="M19.53 37.68 L7.8 37.68 L7.8 9.08 L7.92 8.13 L8.06 7.68 L8.5 6.83 L9.13 6.12 L9.92 5.57 L10.81 5.24 L11.76 5.12 L20.47 5.12 L21.92 5.15 L22.39 5.24 L23.28 5.57 L23.69 5.82 L24.4 6.45 L24.7 6.83 L25.14 7.68 L25.37 8.6 L25.4 9.08 L25.4 22.89 L24.99 23.43 L23.59 24.81 L22.76 25.82 L21.68 27.47 L20.83 29.24 L20.2 31.11 L19.83 33.04 L19.7 35 L19.83 36.96 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.92 8.1 L8.18 7.39 L8.56 6.75 L8.87 6.37 L9.24 6.03 L9.64 5.74 L10.3 5.4 L10.78 5.24 L11.51 5.13 L21.44 5.12 L22.18 5.19 L22.9 5.4 L23.35 5.61 L23.77 5.88 L24.33 6.37 L24.64 6.75 L25.02 7.39 L25.28 8.1 L25.39 8.83 L25.4 22.76 M3.84 37.68 L19.7 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M37.72 19.65 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

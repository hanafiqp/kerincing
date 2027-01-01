// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-map-pin-simple",
  label: "Fuel pump map pin simple",
  group: "Stock & transport actions",
  story: "Pump runs, pin lands",
  color: "#2DBE6C",
  accent: "#FF5263",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-map-pin",
  line: `<g data-part="base"><path class="s n" d="M23.44 37.68 L7.8 37.68 L7.8 9.08 L7.92 8.13 L8.25 7.24 L8.5 6.83 L9.13 6.12 L9.51 5.82 L9.92 5.57 L10.81 5.24 L11.76 5.12 L21.92 5.15 L22.84 5.38 L23.69 5.82 L24.4 6.45 L24.95 7.24 L25.28 8.13 L25.4 9.08 L25.4 27.44 L25.11 27.8 L24.26 29.44 L23.93 30.29 L23.39 32.48 L23.22 34.68 L23.41 36.83 L23.52 37.25 Z"/><path d="M7.8 37.68 L7.81 8.83 L7.87 8.34 L7.99 7.86 L8.18 7.39 L8.42 6.96 L8.87 6.37 L9.24 6.03 L9.64 5.74 L10.07 5.5 L10.54 5.31 L11.02 5.19 L11.51 5.13 L21.69 5.13 L22.18 5.19 L22.66 5.31 L23.35 5.61 L23.77 5.88 L24.15 6.19 L24.64 6.75 L25.02 7.39 L25.21 7.86 L25.33 8.34 L25.39 8.83 L25.4 27.23 M3.84 37.68 L23.41 37.68"/><path d="M7.8 17.88 H25.4"/><path d="M25.4 23.16 L27.84 23.17 L28.55 23.31 L29 23.5 M37.72 21.14 L37.72 15.68 L31.12 9.08"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68"/><path class="i" d="M3.84 37.68 H29.36"/><path class="i" d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08"/><path class="ko i" d="M7.8 17.88 H25.4"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 37.68 V9.08 A3.96 3.96 0 0 1 11.76 5.12 H21.44 A3.96 3.96 0 0 1 25.4 9.08 V37.68" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M3.84 37.68 H29.36" fill="none" stroke="#2DBE6C"/><path d="M25.4 23.16 H27.6 A3.08 3.08 0 0 1 30.68 26.24 V29.32 A3.52 3.52 0 0 0 37.72 29.32 V15.68 L31.12 9.08" fill="none" stroke="#2DBE6C"/><path d="M7.8 17.88 H25.4" fill="none" stroke="#fff"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="34.6" r="2" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};

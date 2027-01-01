// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-clock-simple",
  label: "Toilet clock simple",
  group: "Room & key actions",
  story: "Cistern fills, hands tick",
  color: "#7A86E0",
  accent: "#B98CFF",
  body: "ceramic",
  size: 1.8,
  simple: "toilet-clock",
  line: `<g data-part="base"><path class="s n" d="M19.65 38.12 L12.2 38.12 L13.52 31.96 L12.19 30.85 L11.33 29.9 L10.58 28.84 L9.95 27.67 L9.29 25.95 L8.96 24.54 L8.75 23.02 L8.68 21.4 L27.65 21.4 L27.05 21.93 L25.15 23.29 L24.01 24.36 L22.51 26.16 L21.31 28.17 L20.43 30.34 L19.89 32.61 L19.7 34.95 L19.87 37.28 Z"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path d="M19.9 38.12 L12.2 38.12 L13.52 31.96 L12.49 31.13 L11.57 30.19 L10.77 29.14 L10.2 28.18 L9.63 26.93 L9.25 25.8 L8.92 24.35 L8.75 23.05 L8.68 21.4 L18.36 21.4"/><path d="M18.36 21.4 L27.53 21.4"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36"/><path class="i" d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path class="i" d="M18.36 21.4 H35.96"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36" fill="#7A86E0" stroke="#7A86E0"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4" fill="none" stroke="#7A86E0"/><path d="M18.36 21.4 H35.96" fill="none" stroke="#7A86E0"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

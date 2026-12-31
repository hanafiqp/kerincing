// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-snow-simple",
  label: "Home snow simple",
  group: "Home actions",
  story: "Door knocks, flake turns",
  color: "#FF8A3D",
  accent: "#3F9BFF",
  body: "wood",
  size: 2.4,
  simple: "home-snow",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.97 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L12.12 36.54 L12.57 36.68 L13.52 36.8 L22.5 36.8 L22.71 36.08 L22.94 33.94 L22.99 33.21 L22.94 31.66 L23.59 29.47 L23.97 28.81 L25.55 27.15 L26.2 26.73 L26.93 26.42 L28.67 25.14 L29.89 24.39 L31.85 23.51 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.18 34.96 L10.63 35.55 L11 35.89 L11.4 36.18 L12.06 36.52 L12.54 36.68 L13.02 36.77 L22.5 36.8 M32.44 22.97 L32.44 16.56"/><path d="M17.04 36.8 L17.04 27.56 L17.16 26.83 L17.52 26.19 L17.87 25.84 L18.29 25.58 L18.99 25.37 L22.76 25.36 L23.25 25.42 L23.93 25.7 L24.48 26.19 L24.84 26.83 L24.96 27.56"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V44.8 M29.3 32.3 L43.7 40.7 M43.7 32.3 L29.3 40.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M29 36.5 A7.5 7.5 0 1 1 44 36.5 A7.5 7.5 0 1 1 29 36.5 Z"/><path class="gap i" d="M36.5 28.2 V44.8"/><path class="gap i" d="M29.3 32.3 L43.7 40.7"/><path class="gap i" d="M43.7 32.3 L29.3 40.7"/><g data-part="mark"><path class="i" d="M36.5 28.2 V44.8"/><path class="i" d="M29.3 32.3 L43.7 40.7"/><path class="i" d="M43.7 32.3 L29.3 40.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M29 36.5 A7.5 7.5 0 1 1 44 36.5 A7.5 7.5 0 1 1 29 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 28.2 V44.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 32.3 L43.7 40.7" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43.7 32.3 L29.3 40.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V44.8" fill="none" stroke="#3F9BFF"/><path d="M29.3 32.3 L43.7 40.7" fill="none" stroke="#3F9BFF"/><path d="M43.7 32.3 L29.3 40.7" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {part: "mark", verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 400, sfx: "ice", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-minus-simple",
  label: "Home minus simple",
  group: "Basic places & time",
  story: "Door knocks, minus slides",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "wood",
  size: 2.4,
  simple: "home-minus",
  line: `<g data-part="base"><path class="s n" d="M32.44 29.88 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.26 35.09 L10.89 35.8 L11.68 36.35 L12.57 36.68 L13.52 36.8 L22.99 36.8 L23.2 36.24 L23.27 35.13 L23.84 33.56 L24.51 32.64 L25.63 31.43 L27.11 30.59 L28.19 30.25 L29.34 30.11 L31.44 30.18 L32.2 30.11 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.18 34.96 L10.63 35.55 L11 35.89 L11.4 36.18 L12.06 36.52 L12.54 36.68 L13.02 36.77 L22.99 36.8 M32.44 29.88 L32.44 16.56"/><path d="M17.04 36.8 L17.05 27.31 L17.16 26.83 L17.38 26.39 L17.68 26 L18.07 25.7 L18.51 25.48 L18.99 25.37 L22.76 25.36 L23.49 25.48 L24.13 25.84 L24.48 26.19 L24.74 26.61 L24.95 27.31 L24.96 31.81"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

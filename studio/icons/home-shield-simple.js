// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-shield-simple",
  label: "Home shield simple",
  group: "Home actions",
  story: "Door knocks, shield holds",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "wood",
  size: 2.4,
  simple: "home-shield",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.48 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.52 36.8 L22.5 36.8 L22.81 36.09 L22.86 35.38 L22.82 31.6 L22.89 29.94 L23.32 28.35 L23.69 27.62 L24.7 26.34 L25.98 25.32 L26.71 24.94 L28.26 24.4 L31.8 22.98 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.18 34.96 L10.63 35.55 L11 35.89 L11.4 36.18 L12.06 36.52 L12.54 36.68 L13.02 36.77 L22.75 36.8 M32.44 22.48 L32.44 16.56"/><path d="M17.04 36.8 L17.04 27.56 L17.16 26.83 L17.38 26.39 L17.68 26 L18.07 25.7 L18.51 25.48 L19.24 25.36 L23.01 25.37 L23.71 25.58 L24.13 25.84 L24.48 26.19"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/><g data-part="mark"><path class="i" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};

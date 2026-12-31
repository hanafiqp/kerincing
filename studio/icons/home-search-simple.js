// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-search-simple",
  label: "Home search simple",
  group: "Basic places & time",
  story: "Door knocks, lens looks round",
  color: "#FF8A3D",
  accent: "#46C8FF",
  body: "wood",
  size: 2.4,
  simple: "home-search",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.48 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L11.68 36.35 L12.57 36.68 L13.52 36.8 L22.5 36.8 L22.7 36.06 L22.6 33.84 L22.88 31.59 L23.36 30.14 L24 28.74 L24.42 28.09 L25.81 26.23 L28.23 24.32 L28.89 23.91 L30.29 23.29 L31.78 22.92 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.63 33.58 L9.75 34.06 L9.94 34.53 L10.18 34.96 L10.63 35.55 L11 35.89 L11.4 36.18 L12.06 36.52 L12.54 36.68 L13.02 36.77 L22.5 36.8 M32.44 22.48 L32.44 16.56"/><path d="M17.04 36.8 L17.04 27.56 L17.16 26.83 L17.52 26.19 L17.87 25.84 L18.29 25.58 L18.99 25.37 L23.01 25.37 L23.71 25.58 L24.32 26 L24.74 26.61 L24.9 27.07"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-front-plus-simple",
  label: "Shop front plus simple",
  group: "Stays",
  story: "Awning flaps, plus spins in",
  color: "#FF6B8A",
  accent: "#5B7CFF",
  body: "stone",
  size: 4,
  simple: "shop-front-plus",
  line: `<g data-part="base"><path class="s" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="s n" d="M34.2 23.37 L34.2 21.4 L7.8 21.4 L7.83 34.18 L8.07 35.07 L8.53 35.86 L8.83 36.21 L9.56 36.77 L10.41 37.12 L10.86 37.21 L22.74 37.24 L23.2 36.44 L23.23 35.67 L23.61 34.17 L24.35 32.81 L24.86 32.22 L25.97 31.17 L27.41 30.48 L28.18 30.27 L29.82 30.17 L30.13 29.72 L30.15 28.9 L30.31 28.14 L30.82 26.62 L31.69 25.29 L32.24 24.75 L33.52 23.85 Z"/><path d="M7.8 21.4 L7.81 33.96 L7.93 34.67 L8.09 35.12 L8.44 35.75 L8.75 36.12 L9.1 36.45 L9.7 36.85 L10.37 37.11 L11.08 37.23 L22.99 37.24 M16.6 37.24 L16.6 28.44 L25.4 28.44 L25.4 31.37"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="gap b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="ko i" d="M16.6 37.24 V28.44 H25.4 V37.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M16.6 37.24 V28.44 H25.4 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

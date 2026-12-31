// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shop-front-star-simple",
  label: "Shop front star simple",
  group: "Stays",
  story: "Awning flaps, star twirls",
  color: "#FF6B8A",
  accent: "#FFC83D",
  body: "stone",
  size: 4,
  simple: "shop-front-star",
  line: `<g data-part="base"><path class="s" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="s n" d="M34.2 22.39 L34.2 21.4 L7.8 21.4 L7.8 33.72 L7.92 34.63 L8.07 35.07 L8.53 35.86 L9.18 36.51 L9.56 36.77 L10.41 37.12 L11.32 37.24 L22.24 37.24 L22.4 36.4 L22.22 35.56 L22.21 33.85 L22.6 32.19 L22.96 31.41 L23.45 30.7 L23.98 30.03 L24.63 29.45 L26.16 28.58 L27.02 28.31 L29.53 27.92 L29.97 27.44 L31.06 25.27 L31.56 24.6 L32.12 23.95 L32.78 23.43 L33.5 23.04 Z"/><path d="M7.8 21.4 L7.81 33.96 L7.93 34.67 L8.09 35.12 L8.44 35.75 L8.75 36.12 L9.1 36.45 L9.7 36.85 L10.37 37.11 L11.08 37.23 L22.49 37.24 M16.6 37.24 L16.6 28.44 L25.4 28.44 L25.4 28.68"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z"/><path class="gap b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="b" d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4"/><path class="ko i" d="M16.6 37.24 V28.44 H25.4 V37.24"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 5.56 H33.32 L37.72 15.24 A5.54 5.54 0 0 1 26.63 15.24 A5.63 5.63 0 0 1 15.37 15.24 A5.54 5.54 0 0 1 4.28 15.24 Z" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M7.8 21.4 V33.72 A3.52 3.52 0 0 0 11.32 37.24 H30.68 A3.52 3.52 0 0 0 34.2 33.72 V21.4" fill="#FF6B8A" stroke="#FF6B8A"/><path d="M16.6 37.24 V28.44 H25.4 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

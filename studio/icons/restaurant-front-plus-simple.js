// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "restaurant-front-plus-simple",
  label: "Restaurant plus simple",
  group: "Stays",
  story: "Door swings, plus spins in",
  color: "#4CAF50",
  accent: "#5B7CFF",
  body: "stone",
  size: 4,
  simple: "restaurant-front-plus",
  line: `<g data-part="base"><path class="s n" d="M22.98 37.24 L5.16 37.24 L5.16 9.08 L5.28 8.17 L5.63 7.32 L5.89 6.94 L6.54 6.29 L7.33 5.83 L8.22 5.59 L8.68 5.56 L33.32 5.56 L34.23 5.68 L35.08 6.03 L35.81 6.59 L36.37 7.32 L36.72 8.17 L36.84 9.08 L36.84 22.91 L35.95 23.21 L35.08 23.28 L33.45 23.97 L32.69 24.39 L31.42 25.63 L30.95 26.43 L30.27 28.05 L30.11 29.88 L29.47 30.11 L27.7 30.41 L26.8 30.7 L25.39 31.71 L24.72 32.31 L24.18 33.02 L23.44 34.61 L23.24 35.47 L23.2 36.35 Z"/><path class="s ac" d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z"/><path d="M5.16 37.24 L5.17 8.84 L5.23 8.36 L5.36 7.9 L5.55 7.46 L5.8 7.05 L6.11 6.68 L6.46 6.35 L6.85 6.07 L7.28 5.85 L7.96 5.63 L8.68 5.56 L33.32 5.56 L33.8 5.59 L34.27 5.69 L34.72 5.85 L35.15 6.07 L35.54 6.35 L35.89 6.68 L36.33 7.25 L36.64 7.9 L36.77 8.36 L36.83 8.84 L36.84 23.04 M3.4 37.24 L23.12 37.24"/><path d="M11.67 12.6 L11.7 17.5 L11.83 18.23 L12.19 19.16 L12.58 19.79 L12.89 20.18 L13.43 20.7 L14.05 21.12 L14.72 21.44 L15.19 21.59 L15.68 21.7 L16.43 21.75 L17.17 21.7 L17.66 21.59 L18.13 21.44 L18.8 21.12 L19.42 20.7 L19.96 20.18 L20.27 19.79 L20.66 19.16 L20.95 18.47 L21.15 17.5 L21.18 12.6 M16.42 12.6 L16.42 30.2 M30.24 12.6 L30.24 27.97"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 37.24 V9.08 A3.52 3.52 0 0 1 8.68 5.56 H33.32 A3.52 3.52 0 0 1 36.84 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M11.67 12.6 V17 A4.75 4.75 0 0 0 21.18 17 V12.6"/><path class="ko i" d="M16.42 12.6 V30.2"/><path class="ko i" d="M30.24 12.6 V30.2"/><path class="ko b" d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 37.24 V9.08 A3.52 3.52 0 0 1 8.68 5.56 H33.32 A3.52 3.52 0 0 1 36.84 9.08 V37.24" fill="#4CAF50" stroke="#4CAF50"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#4CAF50"/><path d="M11.67 12.6 V17 A4.75 4.75 0 0 0 21.18 17 V12.6" fill="none" stroke="#fff"/><path d="M16.42 12.6 V30.2" fill="none" stroke="#fff"/><path d="M30.24 12.6 V30.2" fill="none" stroke="#fff"/><path d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z" fill="#fff" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

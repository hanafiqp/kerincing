// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "restaurant-front-heart-simple",
  label: "Restaurant front heart simple",
  group: "Stays",
  story: "Door swings, heart beats",
  color: "#4CAF50",
  accent: "#FF5C93",
  body: "stone",
  size: 4,
  simple: "restaurant-front-heart",
  line: `<g data-part="base"><path class="s n" d="M22.98 37.24 L5.16 37.24 L5.19 8.62 L5.28 8.17 L5.63 7.32 L6.19 6.59 L6.92 6.03 L7.33 5.83 L8.22 5.59 L8.68 5.56 L33.32 5.56 L34.23 5.68 L35.08 6.03 L35.81 6.59 L36.37 7.32 L36.72 8.17 L36.84 9.08 L36.84 24.89 L36.05 25.23 L35.25 24.98 L33.59 24.85 L31.05 25.16 L29.43 25.77 L28.64 26.16 L27.13 27.08 L25.81 28.27 L25.25 28.96 L24.73 29.68 L23.91 31.27 L23.31 32.93 L23.14 33.79 L23.06 36.39 Z"/><path class="s ac" d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z"/><path d="M5.16 37.24 L5.17 8.84 L5.23 8.36 L5.36 7.9 L5.55 7.46 L5.8 7.05 L6.11 6.68 L6.46 6.35 L7.06 5.95 L7.5 5.76 L8.2 5.59 L8.68 5.56 L33.32 5.56 L33.8 5.59 L34.27 5.69 L34.94 5.95 L35.35 6.2 L35.89 6.68 L36.2 7.05 L36.45 7.46 L36.71 8.13 L36.83 8.84 L36.84 25.03 M3.4 37.24 L23.12 37.24"/><path d="M11.67 12.6 L11.7 17.5 L11.83 18.23 L12.19 19.16 L12.58 19.79 L12.89 20.18 L13.43 20.7 L14.05 21.12 L14.72 21.44 L15.19 21.59 L15.68 21.7 L16.43 21.75 L17.17 21.7 L17.66 21.59 L18.13 21.44 L18.8 21.12 L19.42 20.7 L19.96 20.18 L20.27 19.79 L20.66 19.16 L20.95 18.47 L21.15 17.5 L21.18 12.6 M16.42 12.6 L16.42 30.2 M30.24 12.6 L30.24 25.24"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 37.24 V9.08 A3.52 3.52 0 0 1 8.68 5.56 H33.32 A3.52 3.52 0 0 1 36.84 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M11.67 12.6 V17 A4.75 4.75 0 0 0 21.18 17 V12.6"/><path class="ko i" d="M16.42 12.6 V30.2"/><path class="ko i" d="M30.24 12.6 V30.2"/><path class="ko b" d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 37.24 V9.08 A3.52 3.52 0 0 1 8.68 5.56 H33.32 A3.52 3.52 0 0 1 36.84 9.08 V37.24" fill="#4CAF50" stroke="#4CAF50"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#4CAF50"/><path d="M11.67 12.6 V17 A4.75 4.75 0 0 0 21.18 17 V12.6" fill="none" stroke="#fff"/><path d="M16.42 12.6 V30.2" fill="none" stroke="#fff"/><path d="M30.24 12.6 V30.2" fill="none" stroke="#fff"/><path d="M30.24 12.6 C27.6 14.8 26.72 18.76 27.16 23.16 H30.24 Z" fill="#fff" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

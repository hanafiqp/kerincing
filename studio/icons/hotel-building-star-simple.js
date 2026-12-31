// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-star-simple",
  label: "Hotel building star simple",
  group: "Stays",
  story: "Lift dings, star twirls",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "stone",
  size: 7,
  simple: "hotel-building-star",
  line: `<g data-part="base"><path class="s n" d="M22.24 37.24 L6.92 37.24 L6.95 8.62 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.09 5.83 L9.98 5.59 L10.44 5.56 L32.02 5.59 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 21.92 L34.3 22.68 L32.76 23.43 L31.48 24.63 L31 25.41 L29.88 27.64 L29.3 27.98 L27.52 28.19 L25.77 28.78 L24.22 29.78 L23.57 30.43 L23.05 31.16 L22.66 31.97 L22.24 33.7 L22.1 34.58 L22.4 36.36 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.71 6.86 L8.04 6.51 L8.41 6.2 L8.82 5.95 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.51 5.69 L32.96 5.85 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 22.29 M3.4 37.24 L22.62 37.24"/><path d="M16.6 12.6 V23.16 M25.4 12.6 V23.16 M16.6 17.88 H25.4"/><path d="M17.48 37.24 L17.48 30.2 L23.55 30.2"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M16.6 12.6 V23.16"/><path class="ko i" d="M25.4 12.6 V23.16"/><path class="ko i" d="M16.6 17.88 H25.4"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#8B5CF6"/><path d="M16.6 12.6 V23.16" fill="none" stroke="#fff"/><path d="M25.4 12.6 V23.16" fill="none" stroke="#fff"/><path d="M16.6 17.88 H25.4" fill="none" stroke="#fff"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-plus-simple",
  label: "Image plus simple",
  group: "Interface",
  story: "Sun hops, plus spins in",
  color: "#3F9BFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "image-plus",
  line: `<g data-part="frame"><path class="s n" d="M24 40 L12 40 L11 39.93 L9.55 39.56 L8.22 38.89 L7.05 37.95 L6.11 36.78 L5.63 35.91 L5.28 34.97 L5.07 34 L5 33 L5.02 13.5 L5.28 12.03 L5.86 10.65 L6.71 9.42 L7.81 8.4 L9.09 7.63 L10.03 7.28 L11 7.07 L12 7 L34 7 L35 7.07 L35.97 7.28 L36.91 7.63 L38.19 8.4 L38.95 9.05 L39.6 9.81 L40.14 10.65 L40.56 11.55 L40.84 12.51 L41 14 L41 24.5 L39.92 24.17 L38.88 23.62 L37.75 23.26 L36.58 23.2 L35.41 23.24 L34.29 23.59 L33.21 24.03 L32.26 24.74 L31.45 25.61 L30.81 26.62 L30.37 27.73 L30.13 28.92 L30.13 30.14 L28.9 30.15 L27.72 30.39 L26.61 30.84 L25.6 31.48 L24.73 32.29 L24.02 33.24 L23.58 34.32 L23.24 35.45 L23.2 36.62 L23.26 37.79 L23.62 38.91 Z"/><path d="M24 40 L12 40 L11.25 39.96 L10.51 39.84 L9.79 39.64 L9.09 39.37 L8.43 39.02 L7.81 38.6 L7.23 38.12 L6.71 37.58 L6.25 36.99 L5.86 36.35 L5.53 35.68 L5.22 34.73 L5.07 34 L5 33.25 L5.02 13.5 L5.22 12.27 L5.44 11.55 L5.74 10.87 L6.11 10.22 L6.55 9.61 L7.42 8.71 L8.22 8.11 L9.32 7.53 L10.51 7.16 L11.75 7 L34.25 7 L35.49 7.16 L36.21 7.36 L36.91 7.63 L37.57 7.98 L38.19 8.4 L38.77 8.88 L39.29 9.42 L39.75 10.01 L40.14 10.65 L40.47 11.32 L40.78 12.27 L40.96 13.25 L41 14 L41 24.75"/><path d="M6.5 35.5 L19 23.5 L26.07 30.92"/></g><g data-part="sun"><path class="s lt" d="M33 17 A3 3 0 0 1 30 20 A3 3 0 0 1 27 17 A3 3 0 0 1 30 14 A3 3 0 0 1 33 17 Z"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M12 7 H34 A7 7 0 0 1 41 14 V33 A7 7 0 0 1 34 40 H12 A7 7 0 0 1 5 33 V14 A7 7 0 0 1 12 7 Z"/><path class="ko i" d="M6.5 35.5 L19 23.5 L29 34"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="sun"><path class="ko i" d="M33 17 A3 3 0 0 1 30 20 A3 3 0 0 1 27 17 A3 3 0 0 1 30 14 A3 3 0 0 1 33 17 Z"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M12 7 H34 A7 7 0 0 1 41 14 V33 A7 7 0 0 1 34 40 H12 A7 7 0 0 1 5 33 V14 A7 7 0 0 1 12 7 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M6.5 35.5 L19 23.5 L29 34" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="sun"><path d="M33 17 A3 3 0 0 1 30 20 A3 3 0 0 1 27 17 A3 3 0 0 1 30 14 A3 3 0 0 1 33 17 Z" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {frame: null, sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [-4, -1], hold: 100, sfx: "shutter"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

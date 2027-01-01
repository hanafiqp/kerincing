// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-plus-simple",
  label: "Credit card plus simple",
  group: "Basic shopping",
  story: "Card swipes, plus spins in",
  color: "#FF6B5B",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-plus",
  line: `<g data-part="base"><path class="s n" d="M23 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L4.98 31.78 L4.33 30.45 L4.02 29 L4 13.5 L4.08 12.51 L4.33 11.55 L4.72 10.64 L5.59 9.44 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35 7.5 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 24.5 L40.1 24.32 L39.29 23.8 L38.41 23.44 L37.48 23.24 L36.53 23.2 L35.58 23.23 L34.65 23.43 L32.93 24.21 L32.2 24.87 L30.97 26.3 L30.29 28.15 L30.17 29.15 L30.16 30.11 L29.19 30.12 L28.2 30.24 L27.27 30.52 L26.43 30.95 L25.6 31.47 L24.9 32.12 L23.81 33.68 Z"/><path d="M23.25 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.82 34.09 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.59 32.56 L5.12 31.99 L4.85 31.57 L4.51 30.91 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.98 10.22 L5.42 9.62 L5.94 9.09 L6.51 8.62 L7.14 8.22 L7.82 7.91 L8.53 7.68 L9.26 7.55 L10 7.5 L35.25 7.51 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.64 8.11 L38.28 8.48 L38.88 8.92 L39.24 9.26 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.87 12.27 L40.98 13 L41 13.5 L41 24.75"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", part: "base", by: [0, -3], hold: 50, material: "zip", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-arrow-down-simple",
  label: "Credit card arrow down simple",
  group: "Card & cash",
  story: "Card swipes, arrow darts",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-arrow-down",
  line: `<g data-part="base"><path class="s n" d="M24.5 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L4.98 31.78 L4.33 30.45 L4.02 29 L4.02 13 L4.33 11.55 L4.72 10.64 L5.27 9.81 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35 7.5 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 24 L40.1 23.76 L39.27 23.24 L38.37 22.88 L37.42 22.68 L36.45 22.65 L35.49 22.69 L34.55 22.99 L32.81 23.79 L31.41 25.16 L30.88 25.99 L30.49 26.92 L30.26 27.93 L30.14 28.92 L30.15 30.75 L29.7 31.16 L28.85 31.33 L27.23 32 L25.85 33.11 L25.36 33.81 Z"/><path d="M24.75 34.5 L10 34.5 L9.26 34.45 L8.77 34.37 L8.05 34.17 L7.59 33.99 L6.93 33.65 L6.51 33.38 L5.94 32.91 L5.59 32.56 L5.12 31.99 L4.61 31.14 L4.33 30.45 L4.13 29.73 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.85 10.43 L5.27 9.81 L5.59 9.44 L6.12 8.92 L6.72 8.48 L7.36 8.11 L8.29 7.75 L9.01 7.58 L10 7.5 L35 7.5 L35.5 7.52 L36.23 7.63 L36.95 7.83 L37.41 8.01 L38.07 8.35 L38.69 8.77 L39.06 9.09 L39.58 9.62 L40.02 10.22 L40.39 10.86 L40.67 11.55 L40.87 12.27 L40.98 13 L41 13.5 L41 24.25"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FFC83D"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-arrow-up-simple",
  label: "Credit card arrow up simple",
  group: "Card & cash",
  story: "Card swipes, arrow darts",
  color: "#FF6B5B",
  accent: "#2FC274",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-arrow-up",
  line: `<g data-part="base"><path class="s n" d="M24 34.5 L9.5 34.48 L8.05 34.17 L7.14 33.78 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.08 29.49 L4 28.5 L4 13.5 L4.18 12.03 L4.51 11.09 L5.27 9.81 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35.5 7.52 L36.47 7.68 L37.86 8.22 L38.69 8.77 L39.41 9.44 L40.02 10.22 L40.49 11.09 L40.82 12.03 L40.98 13 L41 24.5 L40.12 24.26 L39.3 23.75 L37.49 23.19 L35.59 23.18 L34.66 23.38 L33.78 23.73 L32.19 24.8 L26.21 30.76 L25.11 32.1 L24.38 33.68 Z"/><path d="M24 34.5 L10 34.5 L9.26 34.45 L8.77 34.37 L8.05 34.17 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.76 32.74 L5.42 32.38 L4.98 31.78 L4.61 31.14 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.85 10.43 L5.27 9.81 L5.76 9.26 L6.31 8.77 L6.93 8.35 L7.59 8.01 L8.29 7.75 L9.01 7.58 L10 7.5 L35.25 7.51 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.64 8.11 L38.28 8.48 L38.88 8.92 L39.24 9.26 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.87 12.27 L40.98 13 L41 13.5 L41 24.75"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};

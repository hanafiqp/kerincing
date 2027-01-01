// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-check-simple",
  label: "Credit card check simple",
  group: "Basic shopping",
  story: "Card swipes, check lands",
  color: "#FF6B5B",
  accent: "#2FC274",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-check",
  line: `<g data-part="base"><path class="s n" d="M23.5 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.08 29.49 L4 28.5 L4.02 13 L4.33 11.55 L4.98 10.22 L5.94 9.09 L7.14 8.22 L8.53 7.68 L10 7.5 L35.5 7.52 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 25.5 L39.85 26.27 L38.84 27.13 L34.31 32.48 L33.75 32.22 L32.8 31.53 L31.8 31.03 L29.79 30.61 L28.82 30.67 L27.83 30.83 L26.91 31.16 L26.09 31.64 L25.29 32.21 L24.61 32.89 L24.07 33.68 Z"/><path d="M23.5 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.82 34.09 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.59 32.56 L5.12 31.99 L4.85 31.57 L4.51 30.91 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4 13.5 L4.05 12.76 L4.18 12.03 L4.41 11.32 L4.72 10.64 L5.12 10.01 L5.59 9.44 L6.12 8.92 L6.72 8.48 L7.36 8.11 L8.05 7.83 L8.53 7.68 L9.01 7.58 L9.75 7.51 L35 7.5 L35.74 7.55 L36.47 7.68 L37.18 7.91 L37.86 8.22 L38.49 8.62 L39.06 9.09 L39.58 9.62 L39.88 10.01 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.92 12.51 L41 13.5 L41 25.5"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", part: "base", by: [0, -3], hold: 50, material: "zip", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.3, sfx: "success", delay: 150}],
};

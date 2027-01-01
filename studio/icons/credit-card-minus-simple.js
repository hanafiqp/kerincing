// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-minus-simple",
  label: "Credit card minus simple",
  group: "Basic shopping",
  story: "Card swipes, minus slides",
  color: "#FF6B5B",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-minus",
  line: `<g data-part="base"><path class="s n" d="M23 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L4.98 31.78 L4.33 30.45 L4.02 29 L4 13.5 L4.08 12.51 L4.33 11.55 L4.72 10.64 L5.59 9.44 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35 7.5 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 28.5 L40.82 29.97 L40.03 30.11 L38.76 30.19 L37.68 30.11 L34.55 30.19 L29.06 30.12 L28.01 30.32 L26.94 30.66 L25.97 31.17 L25.11 31.85 L24.4 32.65 L23.83 33.57 Z"/><path d="M23.25 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.59 33.99 L6.93 33.65 L6.51 33.38 L5.94 32.91 L5.59 32.56 L5.12 31.99 L4.72 31.36 L4.41 30.68 L4.18 29.97 L4.08 29.49 L4.01 28.75 L4 13.5 L4.08 12.51 L4.33 11.55 L4.61 10.86 L5.12 10.01 L5.59 9.44 L6.31 8.77 L6.93 8.35 L7.82 7.91 L8.53 7.68 L9.26 7.55 L10 7.5 L35.25 7.51 L35.99 7.58 L36.95 7.83 L37.86 8.22 L38.49 8.62 L39.06 9.09 L39.41 9.44 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.67 11.55 L40.87 12.27 L40.95 12.76 L41 13.5 L41 28.5 L40.95 29.24 L40.82 29.97"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-shield-simple",
  label: "Credit card shield simple",
  group: "Card & cash",
  story: "Card swipes, shield holds",
  color: "#FF6B5B",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-shield",
  line: `<g data-part="base"><path class="s n" d="M22.5 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.02 29 L4 13.5 L4.08 12.51 L4.33 11.55 L4.72 10.64 L5.27 9.81 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35.5 7.52 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 22.5 L39.94 22.51 L38.99 22.11 L36.97 21.71 L35.94 21.71 L34.92 21.88 L31.1 23.24 L26.27 25.19 L25.36 25.78 L24.56 26.5 L23.89 27.35 L23.36 28.29 L22.99 29.31 L22.87 30.43 L22.85 33.58 Z"/><path d="M22.75 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.82 34.09 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.59 32.56 L5.12 31.99 L4.85 31.57 L4.51 30.91 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.85 10.43 L5.27 9.81 L5.59 9.44 L6.12 8.92 L6.72 8.48 L7.36 8.11 L8.29 7.75 L9.01 7.58 L10 7.5 L35 7.5 L35.5 7.52 L36.23 7.63 L36.95 7.83 L37.41 8.01 L38.07 8.35 L38.69 8.77 L39.06 9.09 L39.58 9.62 L40.02 10.22 L40.28 10.64 L40.59 11.32 L40.82 12.03 L40.95 12.76 L41 13.5 L41 22.75"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="s ac" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap b" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/><g data-part="mark"><path class="i" d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28 L43.8 30.8 V36.4 C43.8 40.8 40.6 43.8 36.5 45.4 C32.4 43.8 29.2 40.8 29.2 36.4 V30.8 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};

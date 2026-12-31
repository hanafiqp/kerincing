// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-search-simple",
  label: "Credit card search simple",
  group: "Card & cash",
  story: "Card swipes, lens looks round",
  color: "#FF6B5B",
  accent: "#46C8FF",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-search",
  line: `<g data-part="base"><path class="s n" d="M22 34.5 L10 34.5 L9.01 34.42 L7.59 33.99 L6.72 33.52 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.08 29.49 L4 28.5 L4 13.5 L4.18 12.03 L4.72 10.64 L5.59 9.44 L6.72 8.48 L8.05 7.83 L9.01 7.58 L10 7.5 L35.5 7.52 L36.47 7.68 L37.86 8.22 L39.06 9.09 L39.73 9.81 L40.49 11.09 L40.82 12.03 L40.98 13 L41 24 L40.03 23.88 L37.31 22.85 L34.32 22.53 L32.29 22.76 L31.29 22.98 L30.3 23.29 L28.42 24.2 L25.93 26.11 L24.07 28.63 L23.18 30.52 L22.9 31.52 L22.56 33.54 Z"/><path d="M22.25 34.5 L10 34.5 L9.01 34.42 L8.29 34.25 L7.82 34.09 L7.36 33.89 L6.72 33.52 L6.12 33.08 L5.59 32.56 L5.12 31.99 L4.85 31.57 L4.51 30.91 L4.25 30.21 L4.08 29.49 L4.01 28.75 L4.02 13 L4.13 12.27 L4.33 11.55 L4.61 10.86 L4.98 10.22 L5.42 9.62 L5.94 9.09 L6.51 8.62 L7.14 8.22 L7.82 7.91 L8.53 7.68 L9.26 7.55 L10 7.5 L35.25 7.51 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.64 8.11 L38.28 8.48 L38.88 8.92 L39.24 9.26 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.87 12.27 L40.98 13 L41 13.5 L41 24.25"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

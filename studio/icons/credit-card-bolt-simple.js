// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-bolt-simple",
  label: "Credit card bolt simple",
  group: "Card & cash",
  story: "Card swipes, bolt zaps",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-bolt",
  line: `<g data-part="base"><path class="s n" d="M25.5 34.5 L9.5 34.48 L8.05 34.17 L7.14 33.78 L5.94 32.91 L5.27 32.19 L4.72 31.36 L4.33 30.45 L4.08 29.49 L4 28.5 L4.02 13 L4.33 11.55 L4.98 10.22 L5.94 9.09 L7.14 8.22 L8.53 7.68 L10 7.5 L35.5 7.52 L36.47 7.68 L37.86 8.22 L38.69 8.77 L39.41 9.44 L40.02 10.22 L40.49 11.09 L40.92 12.51 L41 13.5 L41 21.5 L39.86 21.78 L38.84 21.68 L37.82 21.76 L36.82 22 L34.96 22.89 L34.16 23.61 L32.84 25.28 L32.24 25.92 L29.01 29.98 L28.11 30.98 L27.75 31.56 L26.79 32.62 L25.95 33.85 Z"/><path d="M25.5 34.5 L10 34.5 L9.26 34.45 L8.77 34.37 L8.05 34.17 L7.59 33.99 L6.93 33.65 L6.51 33.38 L5.94 32.91 L5.27 32.19 L4.85 31.57 L4.41 30.68 L4.18 29.97 L4.02 29 L4.01 13.25 L4.08 12.51 L4.18 12.03 L4.33 11.55 L4.61 10.86 L4.85 10.43 L5.27 9.81 L5.59 9.44 L6.12 8.92 L6.93 8.35 L7.82 7.91 L8.77 7.63 L9.75 7.51 L35 7.5 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.86 8.22 L38.28 8.48 L38.88 8.92 L39.41 9.44 L39.73 9.81 L40.15 10.43 L40.49 11.09 L40.75 11.79 L40.92 12.51 L40.99 13.25 L41 21.75"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};

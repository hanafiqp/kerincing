// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-warning-simple",
  label: "Credit card warning simple",
  group: "Card & cash",
  story: "Card swipes, warning wobbles",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-warning",
  line: `<g data-part="base"><path class="s n" d="M30 34.5 L9.5 34.48 L8.53 34.32 L7.59 33.99 L6.72 33.52 L5.94 32.91 L4.98 31.78 L4.51 30.91 L4.18 29.97 L4.02 29 L4 13.5 L4.08 12.51 L4.33 11.55 L4.72 10.64 L5.27 9.81 L6.31 8.77 L7.14 8.22 L8.05 7.83 L9.5 7.52 L35.5 7.52 L36.47 7.68 L37.41 8.01 L38.28 8.48 L39.06 9.09 L39.73 9.81 L40.28 10.64 L40.67 11.55 L40.92 12.51 L41 13.5 L41 23.5 L39.43 22.54 L38.57 22.19 L36.76 21.85 L35.84 21.86 L34.93 22.03 L33.21 22.72 L31.77 23.98 L31.19 24.75 L30.72 25.63 L30.34 26.52 L30.16 27.58 L30.1 29.63 L30.15 34.1 Z"/><path d="M30 34.5 L9.5 34.48 L8.53 34.32 L7.59 33.99 L6.72 33.52 L6.12 33.08 L5.76 32.74 L5.42 32.38 L4.98 31.78 L4.61 31.14 L4.41 30.68 L4.13 29.73 L4.02 29 L4 28.5 L4.02 13 L4.18 12.03 L4.33 11.55 L4.61 10.86 L5.12 10.01 L5.76 9.26 L6.31 8.77 L6.72 8.48 L7.59 8.01 L8.53 7.68 L9.01 7.58 L9.75 7.51 L35 7.5 L35.99 7.58 L36.47 7.68 L37.18 7.91 L37.86 8.22 L38.49 8.62 L39.06 9.09 L39.58 9.62 L40.02 10.22 L40.28 10.64 L40.59 11.32 L40.82 12.03 L40.95 12.76 L41 13.5 L41 23.5"/><path d="M4 16.8 H41 M12 26 H17"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z"/><path class="ko i" d="M4 16.8 H41"/><path class="ko i" d="M12 26 H17"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 7.5 H35 A6 6 0 0 1 41 13.5 V28.5 A6 6 0 0 1 35 34.5 H10 A6 6 0 0 1 4 28.5 V13.5 A6 6 0 0 1 10 7.5 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M4 16.8 H41" fill="none" stroke="#fff"/><path d="M12 26 H17" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

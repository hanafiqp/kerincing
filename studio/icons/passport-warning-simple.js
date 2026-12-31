// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "passport-warning-simple",
  label: "Passport warning simple",
  group: "Flights & bags",
  story: "Passport opens, warning wobbles",
  color: "#D9456E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.3,
  simple: "passport-warning",
  line: `<g data-part="base"><path class="s n" d="M29.31 37.68 L11.71 37.65 L10.75 37.43 L9.86 37.01 L9.09 36.39 L8.47 35.62 L8.05 34.73 L7.83 33.77 L7.8 33.28 L7.8 9.52 L7.91 8.54 L8.24 7.61 L8.76 6.78 L9.46 6.08 L9.86 5.79 L10.75 5.37 L11.22 5.23 L12.2 5.12 L30.29 5.15 L31.25 5.37 L32.14 5.79 L32.91 6.41 L33.53 7.18 L33.95 8.07 L34.17 9.03 L34.2 9.52 L34.2 21.89 L33.42 22.68 L32.64 23.18 L31.31 24.48 L30.42 26.24 L30.21 27.3 L30.11 28.34 L30.18 36.07 L30.1 37.22 Z"/><path class="s lt" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path d="M29.55 37.68 L11.71 37.65 L10.75 37.43 L10.07 37.13 L9.27 36.56 L8.61 35.83 L8.24 35.19 L8.05 34.73 L7.86 34.02 L7.8 33.28 L7.8 9.52 L7.86 8.78 L7.97 8.3 L8.13 7.84 L8.47 7.18 L8.76 6.78 L9.27 6.24 L9.86 5.79 L10.52 5.45 L10.98 5.29 L11.71 5.15 L29.8 5.12 L30.54 5.18 L31.02 5.29 L31.93 5.67 L32.73 6.24 L33.39 6.97 L33.65 7.39 L33.95 8.07 L34.17 9.03 L34.2 22.14"/><path d="M15.72 30.64 H26.28"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z"/><path class="ko i" d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z"/><path class="ko i" d="M15.72 30.64 H26.28"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 5.12 H29.8 A4.4 4.4 0 0 1 34.2 9.52 V33.28 A4.4 4.4 0 0 1 29.8 37.68 H12.2 A4.4 4.4 0 0 1 7.8 33.28 V9.52 A4.4 4.4 0 0 1 12.2 5.12 Z" fill="#D9456E" stroke="#D9456E"/><path d="M26.72 17.88 A5.72 5.72 0 0 1 21 23.6 A5.72 5.72 0 0 1 15.28 17.88 A5.72 5.72 0 0 1 21 12.16 A5.72 5.72 0 0 1 26.72 17.88 Z" fill="none" stroke="#fff"/><path d="M15.72 30.64 H26.28" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

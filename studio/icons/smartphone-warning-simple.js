// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-warning-simple",
  label: "Smartphone warning simple",
  group: "Device actions",
  story: "Phone buzzes, warning wobbles",
  color: "#0EA5E9",
  accent: "#FFC83D",
  body: "glass",
  size: 0.5,
  simple: "smartphone-warning",
  line: `<g data-part="base"><path class="s n" d="M29.84 37.18 L29.06 37.77 L28.19 38.2 L26.77 38.54 L15.23 38.54 L13.81 38.2 L12.94 37.77 L11.82 36.84 L11.23 36.06 L10.64 34.72 L10.44 33.28 L10.44 9.52 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.16 5.62 L12.94 5.03 L13.81 4.6 L14.75 4.33 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.84 5.62 L30.77 6.74 L31.36 8.08 L31.56 9.52 L31.56 23.88 L31.18 24.75 L30.76 25.39 L30.48 26.21 L30.13 27.84 L30.17 30.93 L30.11 31.45 L30.11 32.94 L30.18 33.82 L30.12 34.17 L30.17 35.59 L30.1 36.86 Z"/><path d="M30.01 37.01 L29.26 37.64 L28.41 38.11 L27.49 38.42 L26.77 38.54 L15.48 38.55 L14.75 38.47 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.71 34.96 L10.53 34.25 L10.45 33.52 L10.44 9.52 L10.49 8.79 L10.71 7.84 L10.99 7.17 L11.51 6.34 L11.99 5.79 L12.74 5.16 L13.37 4.79 L14.04 4.51 L14.75 4.33 L15.72 4.24 L26.52 4.25 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.01 5.79 L30.34 6.15 L30.89 6.95 L31.2 7.61 L31.36 8.08 L31.54 9.03 L31.56 24.12"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-search-simple",
  label: "Smartphone search simple",
  group: "Device actions",
  story: "Phone buzzes, lens looks round",
  color: "#0EA5E9",
  accent: "#FFC83D",
  body: "glass",
  size: 0.5,
  simple: "smartphone-search",
  line: `<g data-part="base"><path class="s n" d="M22.92 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.46 9.03 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.16 5.62 L13.37 4.79 L14.28 4.44 L15.23 4.26 L26.28 4.24 L27.25 4.33 L28.63 4.79 L29.46 5.31 L30.49 6.34 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 22.39 L30.96 23.11 L30.18 23.34 L28.7 24.02 L26.08 25.96 L24.11 28.56 L23.41 30.02 L22.89 31.55 L22.64 33.13 L22.62 35.5 L22.99 37.78 Z"/><path d="M23.09 38.56 L15.72 38.56 L14.99 38.51 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L11.11 35.85 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.58 8.31 L10.8 7.61 L11.11 6.95 L11.51 6.34 L11.99 5.79 L12.35 5.46 L12.94 5.03 L13.37 4.79 L14.04 4.51 L14.51 4.38 L15.23 4.26 L26.77 4.26 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.36 8.08 L31.51 8.79 L31.56 9.52 L31.56 22.64"/><path d="M18.8 31.96 L22.71 31.96"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#FFC83D"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

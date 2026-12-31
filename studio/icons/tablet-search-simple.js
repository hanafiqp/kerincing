// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-search-simple",
  label: "Tablet search simple",
  group: "Screens",
  story: "Tablet tilts, lens looks round",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "glass",
  size: 0.8,
  simple: "tablet-search",
  line: `<g data-part="base"><path class="s n" d="M22.72 38.56 L9.95 38.53 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.29 7.19 L6.71 6.3 L7.33 5.53 L7.7 5.2 L8.53 4.68 L8.99 4.49 L9.46 4.35 L10.44 4.24 L32.05 4.27 L33.01 4.49 L33.9 4.91 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.85 7.66 L35.96 8.64 L35.96 22.38 L35.02 22.55 L33.1 22.65 L32.15 22.8 L30.26 23.3 L28.48 24.16 L26.1 25.93 L24.29 28.29 L23.4 30.04 L23.1 30.98 L22.7 32.88 L22.57 34.79 L22.71 36.67 L22.97 37.58 Z"/><path d="M23.11 38.56 L10.44 38.56 L9.7 38.5 L8.76 38.23 L8.1 37.89 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.1 7.9 L6.29 7.19 L6.59 6.51 L7 5.9 L7.7 5.2 L8.53 4.68 L9.46 4.35 L10.19 4.25 L31.56 4.24 L32.54 4.35 L33.01 4.49 L33.69 4.79 L34.49 5.36 L35.15 6.09 L35.41 6.51 L35.71 7.19 L35.93 8.15 L35.96 22.51"/><path d="M18.36 31.52 L22.68 31.52"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#FFC83D"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

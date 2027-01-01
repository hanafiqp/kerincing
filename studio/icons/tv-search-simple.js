// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-search-simple",
  label: "TV search simple",
  group: "Screens",
  story: "Screen flickers, lens looks round",
  color: "#F2B632",
  accent: "#46C8FF",
  body: "plastic",
  size: 1.8,
  simple: "tv-search",
  line: `<g data-part="base"><path class="s n" d="M22.47 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.8 35.58 L4.28 34.75 L4.09 34.29 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.51 14.22 L5.13 13.45 L5.9 12.83 L6.33 12.6 L6.79 12.41 L7.75 12.19 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.5 13.12 L36.87 13.45 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 22.97 L35.27 22.53 L33.28 22.61 L31.3 22.98 L30.32 23.27 L28.48 24.16 L26.02 26.02 L24.16 28.48 L23.27 30.32 L22.98 31.3 L22.61 33.28 L22.53 35.27 L22.7 36.25 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M22.61 37.24 L7.75 37.21 L7.02 37.07 L6.11 36.69 L5.31 36.12 L4.65 35.39 L4.28 34.75 L4.09 34.29 L3.95 33.82 L3.85 33.09 L3.85 16.31 L3.95 15.58 L4.28 14.65 L4.8 13.82 L5.31 13.28 L5.9 12.83 L6.56 12.49 L7.26 12.27 L7.99 12.17 L33.76 12.16 L34.25 12.19 L34.98 12.33 L35.67 12.6 L36.1 12.83 L36.87 13.45 L37.2 13.82 L37.61 14.43 L37.99 15.34 L38.1 15.82 L38.16 16.56 L38.16 22.97"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-minus-simple",
  label: "TV minus simple",
  group: "Screens",
  story: "Screen flickers, minus slides",
  color: "#F2B632",
  accent: "#5B7CFF",
  body: "plastic",
  size: 1.8,
  simple: "tv-minus",
  line: `<g data-part="base"><path class="s n" d="M22.96 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.8 35.58 L4.28 34.75 L4.09 34.29 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.51 14.22 L5.13 13.45 L5.9 12.83 L6.33 12.6 L6.79 12.41 L7.75 12.19 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.5 13.12 L36.87 13.45 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 29.88 L37.59 30.19 L36.64 30.1 L34.69 30.15 L29.89 30.1 L28.89 30.17 L27.87 30.35 L26.92 30.7 L25.98 31.16 L24.54 32.54 L23.98 33.37 L23.59 34.28 L23.26 35.24 L23.2 36.23 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M23.11 37.24 L7.75 37.21 L7.02 37.07 L6.11 36.69 L5.31 36.12 L4.65 35.39 L4.28 34.75 L4.09 34.29 L3.95 33.82 L3.85 33.09 L3.85 16.31 L4.01 15.34 L4.17 14.88 L4.51 14.22 L4.8 13.82 L5.31 13.28 L5.9 12.83 L6.33 12.6 L7.26 12.27 L8.24 12.16 L33.76 12.16 L34.25 12.19 L34.98 12.33 L35.89 12.71 L36.69 13.28 L37.35 14.01 L37.83 14.88 L38.05 15.58 L38.13 16.07 L38.16 29.88"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

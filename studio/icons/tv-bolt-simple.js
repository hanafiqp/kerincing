// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-bolt-simple",
  label: "TV bolt simple",
  group: "Screens",
  story: "Screen flickers, bolt zaps",
  color: "#F2B632",
  accent: "#5B7CFF",
  body: "plastic",
  size: 1.8,
  simple: "tv-bolt",
  line: `<g data-part="base"><path class="s n" d="M24.93 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L5.13 35.95 L4.8 35.58 L4.28 34.75 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.8 13.82 L5.13 13.45 L5.9 12.83 L6.79 12.41 L7.75 12.19 L8.24 12.16 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.5 13.12 L36.87 13.45 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 21.49 L36.08 22.31 L35.13 22.77 L34.27 23.49 L31.71 26.59 L29.81 29.03 L29.3 29.51 L28.47 30.64 L26.58 32.85 L25.77 34.17 L25.34 35.66 L25.3 36.44 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M25.09 37.24 L7.99 37.23 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.96 35.77 L4.51 35.18 L4.09 34.29 L3.9 33.58 L3.84 32.84 L3.85 16.31 L3.95 15.58 L4.17 14.88 L4.51 14.22 L4.8 13.82 L5.5 13.12 L6.33 12.6 L7.02 12.33 L7.99 12.17 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.31 12.97 L36.69 13.28 L37.35 14.01 L37.61 14.43 L37.91 15.11 L38.1 15.82 L38.15 16.31 L38.16 21.49"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};

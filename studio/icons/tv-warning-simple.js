// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-warning-simple",
  label: "Tv warning simple",
  group: "Screens",
  story: "Screen flickers, warning wobbles",
  color: "#F2B632",
  accent: "#FF5263",
  body: "plastic",
  size: 1.8,
  simple: "tv-warning",
  line: `<g data-part="base"><path class="s n" d="M29.83 37.24 L8.24 37.24 L7.26 37.13 L6.33 36.8 L5.5 36.28 L5.13 35.95 L4.8 35.58 L4.28 34.75 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.51 14.22 L5.13 13.45 L5.9 12.83 L6.79 12.41 L7.75 12.19 L8.24 12.16 L33.76 12.16 L34.74 12.27 L35.21 12.41 L35.67 12.6 L36.5 13.12 L37.2 13.82 L37.49 14.22 L37.72 14.65 L38.05 15.58 L38.16 16.56 L38.16 21.99 L37.13 21.86 L36.09 21.86 L35.06 22.02 L34.07 22.35 L33.14 22.84 L32.3 23.49 L31.53 24.18 L30.91 25.09 L30.5 26.2 L30.2 27.31 L30.11 29.62 L30.17 32.84 L30.11 33.96 L30.19 34.52 L30.13 34.98 L30.19 35.47 L30.1 35.91 L30.11 36.79 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M30.04 37.24 L7.99 37.23 L7.26 37.13 L6.56 36.91 L5.9 36.57 L5.31 36.12 L4.8 35.58 L4.28 34.75 L3.95 33.82 L3.85 33.09 L3.85 16.31 L4.01 15.34 L4.39 14.43 L4.8 13.82 L5.13 13.45 L5.9 12.83 L6.79 12.41 L7.26 12.27 L7.99 12.17 L33.76 12.16 L34.74 12.27 L35.67 12.6 L36.31 12.97 L36.69 13.28 L37.35 14.01 L37.61 14.43 L37.91 15.11 L38.1 15.82 L38.15 16.31 L38.16 21.99"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

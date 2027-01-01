// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tv-clock-simple",
  label: "TV clock simple",
  group: "Screens",
  story: "Screen flickers, hands tick",
  color: "#F2B632",
  accent: "#B98CFF",
  body: "plastic",
  size: 1.8,
  simple: "tv-clock",
  line: `<g data-part="base"><path class="s n" d="M19.53 37.24 L7.75 37.21 L7.26 37.13 L6.33 36.8 L5.5 36.28 L4.8 35.58 L4.28 34.75 L4.09 34.29 L3.95 33.82 L3.84 32.84 L3.84 16.56 L3.95 15.58 L4.28 14.65 L4.51 14.22 L5.13 13.45 L5.5 13.12 L5.9 12.83 L6.79 12.41 L7.75 12.19 L8.24 12.16 L34.25 12.19 L35.21 12.41 L35.67 12.6 L36.5 13.12 L37.2 13.82 L37.72 14.65 L38.05 15.58 L38.13 16.07 L38.16 19.52 L36.9 19.82 L34.56 19.71 L33.39 19.78 L31.09 20.21 L28.88 20.98 L27.82 21.49 L25.84 22.74 L24.93 23.48 L23.29 25.15 L22.57 26.08 L21.92 27.06 L20.86 29.15 L20.14 31.37 L19.9 32.52 L19.7 34.85 L19.73 36.03 Z"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12"/><path d="M19.64 37.24 L7.75 37.21 L6.79 36.99 L5.9 36.57 L5.13 35.95 L4.51 35.18 L4.09 34.29 L3.95 33.82 L3.85 33.09 L3.85 16.31 L3.95 15.58 L4.28 14.65 L4.8 13.82 L5.31 13.28 L5.9 12.83 L6.56 12.49 L7.26 12.27 L7.99 12.17 L33.76 12.16 L34.5 12.22 L34.98 12.33 L35.67 12.6 L36.5 13.12 L37.2 13.82 L37.72 14.65 L37.99 15.34 L38.13 16.07 L38.16 19.77"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z"/><path class="i" d="M13.96 5.12 L21 12.16 L28.04 5.12"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 12.16 H33.76 A4.4 4.4 0 0 1 38.16 16.56 V32.84 A4.4 4.4 0 0 1 33.76 37.24 H8.24 A4.4 4.4 0 0 1 3.84 32.84 V16.56 A4.4 4.4 0 0 1 8.24 12.16 Z" fill="#F2B632" stroke="#F2B632"/><path d="M13.96 5.12 L21 12.16 L28.04 5.12" fill="none" stroke="#F2B632"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "click", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

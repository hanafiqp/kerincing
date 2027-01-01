// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keycard-plus-simple",
  label: "Room keycard plus simple",
  group: "Room & key actions",
  story: "Card taps in, plus spins in",
  color: "#D6409F",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.1,
  simple: "keycard-plus",
  line: `<g data-part="base"><path class="s n" d="M22.98 37.68 L13.08 37.68 L12.1 37.57 L11.17 37.24 L10.34 36.72 L9.64 36.02 L9.12 35.19 L8.79 34.26 L8.68 33.28 L8.68 9.52 L8.71 9.03 L8.93 8.07 L9.12 7.61 L9.64 6.78 L9.97 6.41 L10.74 5.79 L11.17 5.56 L12.1 5.23 L13.08 5.12 L29.41 5.15 L29.9 5.23 L30.83 5.56 L31.66 6.08 L32.36 6.78 L32.88 7.61 L33.21 8.54 L33.32 9.52 L33.32 23.88 L31.61 25.43 L30.8 26.74 L30.48 27.42 L30.27 28.17 L30.14 28.92 L30.13 29.73 L29.83 30.16 L29.02 30.16 L28.28 30.29 L26.77 30.75 L25.46 31.56 L24.4 32.65 L23.65 33.96 L23.43 34.67 L23.24 35.41 L23.21 36.91 Z"/><path class="s lt" d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z"/><path d="M22.98 37.68 L13.08 37.68 L12.34 37.62 L11.4 37.35 L10.95 37.13 L10.34 36.72 L9.64 36.02 L9.35 35.62 L9.01 34.96 L8.74 34.02 L8.68 33.28 L8.68 9.52 L8.74 8.78 L8.93 8.07 L9.12 7.61 L9.49 6.97 L10.15 6.24 L10.95 5.67 L11.86 5.29 L12.83 5.13 L29.17 5.13 L29.9 5.23 L30.37 5.37 L30.83 5.56 L31.47 5.93 L32.2 6.59 L32.77 7.39 L33.15 8.3 L33.29 9.03 L33.32 23.88"/><path d="M15.72 12.6 H26.28"/><path d="M21 28.44 V31.96"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 5.12 H28.92 A4.4 4.4 0 0 1 33.32 9.52 V33.28 A4.4 4.4 0 0 1 28.92 37.68 H13.08 A4.4 4.4 0 0 1 8.68 33.28 V9.52 A4.4 4.4 0 0 1 13.08 5.12 Z"/><path class="ko i" d="M15.72 12.6 H26.28"/><path class="ko i" d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z"/><path class="ko i" d="M21 28.44 V31.96"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 5.12 H28.92 A4.4 4.4 0 0 1 33.32 9.52 V33.28 A4.4 4.4 0 0 1 28.92 37.68 H13.08 A4.4 4.4 0 0 1 8.68 33.28 V9.52 A4.4 4.4 0 0 1 13.08 5.12 Z" fill="#D6409F" stroke="#D6409F"/><path d="M15.72 12.6 H26.28" fill="none" stroke="#fff"/><path d="M24.52 24.92 A3.52 3.52 0 0 1 21 28.44 A3.52 3.52 0 0 1 17.48 24.92 A3.52 3.52 0 0 1 21 21.4 A3.52 3.52 0 0 1 24.52 24.92 Z" fill="none" stroke="#fff"/><path d="M21 28.44 V31.96" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

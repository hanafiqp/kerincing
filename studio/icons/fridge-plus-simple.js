// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-plus-simple",
  label: "Fridge plus simple",
  group: "Kitchen & dining actions",
  story: "Fridge hums, plus spins in",
  color: "#3FC1E3",
  accent: "#5B7CFF",
  body: "metal",
  size: 2.6,
  simple: "fridge-plus",
  line: `<g data-part="base"><path class="s n" d="M22.98 38.56 L13.08 38.56 L12.1 38.45 L11.17 38.12 L10.34 37.6 L9.64 36.9 L9.12 36.07 L8.79 35.14 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.93 7.19 L9.35 6.3 L9.97 5.53 L10.34 5.2 L11.17 4.68 L11.63 4.49 L12.59 4.27 L13.08 4.24 L29.41 4.27 L30.37 4.49 L30.83 4.68 L31.66 5.2 L32.36 5.9 L32.88 6.73 L33.21 7.66 L33.32 8.64 L33.32 23.85 L32.08 24.91 L31.07 26.14 L30.4 27.59 L30.11 29.2 L30.12 30.02 L28.62 30.19 L27.85 30.37 L26.31 30.96 L25.64 31.4 L24.54 32.52 L23.44 34.61 L23.25 35.37 L23.26 37.72 Z"/><path d="M23.23 38.56 L13.08 38.56 L12.34 38.5 L11.4 38.23 L10.74 37.89 L10.34 37.6 L9.97 37.27 L9.49 36.71 L9.01 35.84 L8.74 34.9 L8.68 34.16 L8.68 8.64 L8.71 8.15 L8.85 7.42 L9.12 6.73 L9.49 6.09 L10.15 5.36 L10.95 4.79 L11.86 4.41 L12.83 4.25 L29.17 4.25 L29.9 4.35 L30.37 4.49 L30.83 4.68 L31.47 5.05 L32.2 5.71 L32.77 6.51 L33.15 7.42 L33.29 8.15 L33.32 23.75"/><path d="M8.68 16.56 H33.32 M15.28 9.96 V10.84 M15.28 23.16 V28.44"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z"/><path class="ko i" d="M8.68 16.56 H33.32"/><path class="ko i" d="M15.28 9.96 V10.84"/><path class="ko i" d="M15.28 23.16 V28.44"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M8.68 16.56 H33.32" fill="none" stroke="#fff"/><path d="M15.28 9.96 V10.84" fill="none" stroke="#fff"/><path d="M15.28 23.16 V28.44" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ice", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

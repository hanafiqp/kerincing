// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-check-simple",
  label: "Fridge check simple",
  group: "Kitchen & dining actions",
  story: "Fridge hums, check lands",
  color: "#3FC1E3",
  accent: "#2FC274",
  body: "metal",
  size: 2.6,
  simple: "fridge-check",
  line: `<g data-part="base"><path class="s n" d="M22.98 38.56 L13.08 38.56 L12.1 38.45 L11.17 38.12 L10.34 37.6 L9.64 36.9 L9.12 36.07 L8.79 35.14 L8.68 34.16 L8.68 9.13 L8.79 7.66 L9.12 6.73 L9.35 6.3 L9.97 5.53 L10.74 4.91 L11.63 4.49 L12.1 4.35 L13.57 4.24 L29.41 4.27 L30.37 4.49 L30.83 4.68 L31.66 5.2 L32.36 5.9 L32.88 6.73 L33.21 7.66 L33.32 8.64 L33.32 31.71 L31.01 30.8 L29.75 30.65 L28.42 30.69 L27.82 30.84 L27.22 31.04 L26.11 31.6 L25.12 32.35 L24.38 33.29 L23.73 34.34 L23.22 36.09 L23.11 37.31 L23.25 37.91 Z"/><path d="M23.23 38.56 L13.08 38.56 L12.1 38.45 L11.17 38.12 L10.53 37.75 L10.15 37.44 L9.49 36.71 L9.23 36.29 L8.93 35.61 L8.74 34.9 L8.68 34.16 L8.69 8.39 L8.85 7.42 L9.23 6.51 L9.8 5.71 L10.53 5.05 L11.17 4.68 L11.63 4.49 L12.1 4.35 L12.83 4.25 L29.17 4.25 L29.9 4.35 L30.83 4.68 L31.66 5.2 L32.2 5.71 L32.65 6.3 L32.99 6.96 L33.21 7.66 L33.31 8.39 L33.32 31.68"/><path d="M8.68 16.56 H33.32 M15.28 9.96 V10.84 M15.28 23.16 V28.44"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z"/><path class="ko i" d="M8.68 16.56 H33.32"/><path class="ko i" d="M15.28 9.96 V10.84"/><path class="ko i" d="M15.28 23.16 V28.44"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 4.24 H28.92 A4.4 4.4 0 0 1 33.32 8.64 V34.16 A4.4 4.4 0 0 1 28.92 38.56 H13.08 A4.4 4.4 0 0 1 8.68 34.16 V8.64 A4.4 4.4 0 0 1 13.08 4.24 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M8.68 16.56 H33.32" fill="none" stroke="#fff"/><path d="M15.28 9.96 V10.84" fill="none" stroke="#fff"/><path d="M15.28 23.16 V28.44" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ice", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

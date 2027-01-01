// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thermometer-check-simple",
  label: "Thermometer check simple",
  group: "Health actions",
  story: "Mercury climbs, check lands",
  color: "#F0464E",
  accent: "#2FC274",
  body: "glass",
  size: 0.2,
  simple: "thermometer-check",
  line: `<g data-part="base"><path class="s n" d="M23.45 39.22 L22.48 39.43 L21.49 39.53 L20.51 39.53 L19.52 39.43 L18.55 39.22 L17.61 38.9 L16.71 38.49 L15.86 37.99 L15.07 37.39 L14.35 36.72 L13.41 35.57 L12.89 34.73 L12.46 33.83 L12.13 32.9 L11.9 31.94 L11.78 30.95 L11.8 29.47 L12.05 28.01 L12.35 27.06 L12.74 26.16 L13.24 25.3 L13.82 24.5 L14.84 23.42 L14.84 10.4 L14.92 9.41 L15.33 7.99 L16.08 6.7 L16.73 5.96 L17.92 5.07 L19.29 4.48 L20.26 4.28 L21.74 4.28 L22.71 4.48 L24.08 5.07 L24.9 5.63 L25.92 6.7 L26.45 7.54 L26.98 8.93 L27.16 10.4 L27.16 23.42 L27.86 24.12 L28.48 24.89 L29.02 25.72 L29.47 26.6 L29.81 27.53 L30.06 28.49 L30.2 29.47 L30.24 30.46 L29.91 30.62 L28.27 30.73 L27.23 31.02 L26.28 31.48 L25.44 32.1 L24.73 32.85 L24.07 33.68 L23.58 34.61 L23.4 35.1 L23.11 37.16 L23.35 38.71 Z"/><path d="M23.34 39.25 L22.61 39.41 L21.62 39.53 L20.63 39.54 L19.64 39.45 L18.9 39.31 L17.95 39.03 L17.03 38.65 L16.15 38.17 L15.33 37.61 L14.58 36.95 L14.07 36.41 L13.45 35.63 L13.04 35 L12.58 34.12 L12.22 33.19 L11.96 32.23 L11.79 31 L11.78 29.76 L11.89 28.77 L12.18 27.56 L12.63 26.4 L13.23 25.31 L13.97 24.31 L14.84 23.42 L14.86 9.9 L15.02 8.93 L15.33 7.99 L15.79 7.11 L16.23 6.5 L16.73 5.96 L17.3 5.48 L17.92 5.07 L18.59 4.73 L19.29 4.48 L20.01 4.32 L20.75 4.24 L21.5 4.26 L22.23 4.36 L22.95 4.56 L23.64 4.83 L24.29 5.19 L24.9 5.63 L25.44 6.13 L25.92 6.7 L26.33 7.32 L26.67 7.99 L26.92 8.69 L27.08 9.41 L27.16 10.15 L27.16 23.42 L27.87 24.12 L28.49 24.9 L29.03 25.73 L29.47 26.62 L29.82 27.56 L30.07 28.52 L30.21 29.51 L30.24 30.5"/><circle class="pt" cx="21" cy="29.94" r="3.6"/><path d="M21 14.8 V29.32"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z"/><circle class="ko pt" cx="21" cy="29.94" r="3.6"/><path class="ko i" d="M21 14.8 V29.32"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z" fill="#F0464E" stroke="#F0464E"/><circle cx="21" cy="29.94" r="3.6" fill="#fff"/><path d="M21 14.8 V29.32" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "bubble", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

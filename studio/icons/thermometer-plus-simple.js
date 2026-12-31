// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thermometer-plus-simple",
  label: "Thermometer plus simple",
  group: "Health actions",
  story: "Mercury climbs, plus spins in",
  color: "#F0464E",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.2,
  simple: "thermometer-plus",
  line: `<g data-part="base"><path class="s n" d="M23.45 39.22 L21.99 39.49 L21 39.55 L20.01 39.49 L19.03 39.34 L18.08 39.07 L17.16 38.71 L15.86 37.99 L15.07 37.39 L14.35 36.72 L13.41 35.57 L12.89 34.73 L12.46 33.83 L12.13 32.9 L11.9 31.94 L11.78 30.95 L11.77 29.96 L11.86 28.98 L12.05 28.01 L12.53 26.6 L12.98 25.72 L13.52 24.89 L14.14 24.12 L14.84 23.42 L14.86 9.9 L15.16 8.45 L15.55 7.54 L16.08 6.7 L17.1 5.63 L18.36 4.83 L19.29 4.48 L20.75 4.24 L22.23 4.36 L23.64 4.83 L24.5 5.33 L25.61 6.32 L26.21 7.11 L26.67 7.99 L26.98 8.93 L27.16 10.4 L27.16 23.42 L27.86 24.12 L28.48 24.89 L29.26 26.16 L29.81 27.53 L30.06 28.49 L30.16 29.29 L30.13 29.86 L29.84 30.15 L29.19 30.12 L28.01 30.32 L27.42 30.47 L26.31 30.96 L25.81 31.28 L24.92 32.06 L24.19 32.98 L23.64 34.02 L23.27 35.14 L23.2 36.31 L23.24 37.48 L23.47 38.62 Z"/><path d="M23.58 39.18 L22.61 39.41 L21.62 39.53 L20.63 39.54 L19.88 39.48 L18.9 39.31 L17.95 39.03 L17.25 38.75 L16.36 38.3 L15.53 37.76 L14.76 37.12 L14.07 36.41 L13.59 35.83 L13.04 35 L12.58 34.12 L12.22 33.19 L12.02 32.48 L11.81 31.25 L11.76 30.01 L11.89 28.77 L12.18 27.56 L12.63 26.4 L13.23 25.31 L13.97 24.31 L14.84 23.42 L14.84 10.15 L14.92 9.41 L15.08 8.69 L15.33 7.99 L15.79 7.11 L16.23 6.5 L16.73 5.96 L17.3 5.48 L18.14 4.95 L18.82 4.64 L19.53 4.42 L20.26 4.28 L21 4.24 L21.74 4.28 L22.47 4.42 L23.18 4.64 L23.86 4.95 L24.5 5.33 L25.08 5.79 L25.61 6.32 L26.07 6.9 L26.45 7.54 L26.76 8.22 L27.04 9.17 L27.14 9.9 L27.16 23.42 L27.7 23.94 L28.19 24.5 L28.63 25.1 L29.03 25.73 L29.37 26.4 L29.66 27.09 L29.89 27.8 L30.11 28.77"/><circle class="pt" cx="21" cy="29.94" r="3.6"/><path d="M21 14.8 V29.32"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z"/><circle class="ko pt" cx="21" cy="29.94" r="3.6"/><path class="ko i" d="M21 14.8 V29.32"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z" fill="#F0464E" stroke="#F0464E"/><circle cx="21" cy="29.94" r="3.6" fill="#fff"/><path d="M21 14.8 V29.32" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "bubble", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

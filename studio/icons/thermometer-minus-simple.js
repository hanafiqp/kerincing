// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thermometer-minus-simple",
  label: "Thermometer minus simple",
  group: "Health actions",
  story: "Mercury climbs, minus slides",
  color: "#F0464E",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.2,
  simple: "thermometer-minus",
  line: `<g data-part="base"><path class="s n" d="M23.45 39.22 L21.99 39.49 L21 39.55 L20.01 39.49 L19.03 39.34 L18.08 39.07 L17.16 38.71 L15.86 37.99 L15.07 37.39 L14.35 36.72 L13.41 35.57 L12.89 34.73 L12.46 33.83 L12.13 32.9 L11.9 31.94 L11.78 30.95 L11.77 29.96 L11.86 28.98 L12.05 28.01 L12.53 26.6 L12.98 25.72 L13.52 24.89 L14.14 24.12 L14.84 23.42 L14.86 9.9 L15.16 8.45 L15.55 7.54 L16.08 6.7 L17.1 5.63 L18.36 4.83 L19.29 4.48 L20.75 4.24 L22.23 4.36 L23.64 4.83 L24.5 5.33 L25.61 6.32 L26.21 7.11 L26.67 7.99 L26.98 8.93 L27.16 10.4 L27.16 23.42 L27.86 24.12 L28.48 24.89 L29.26 26.16 L29.65 27.06 L29.95 28.01 L30.14 28.98 L30.23 29.96 L29.87 30.12 L28.19 30.25 L27.12 30.57 L26.62 30.8 L26.14 31.07 L25.27 31.73 L24.2 32.96 L23.66 33.9 L23.47 34.41 L23.24 35.46 L23.25 37.61 L23.48 38.67 Z"/><path d="M23.58 39.18 L22.61 39.41 L21.62 39.53 L20.63 39.54 L19.88 39.48 L18.9 39.31 L17.95 39.03 L17.25 38.75 L16.36 38.3 L15.53 37.76 L14.76 37.12 L14.07 36.41 L13.59 35.83 L13.04 35 L12.58 34.12 L12.22 33.19 L12.02 32.48 L11.81 31.25 L11.76 30.01 L11.89 28.77 L12.18 27.56 L12.63 26.4 L13.23 25.31 L13.97 24.31 L14.84 23.42 L14.86 9.9 L14.96 9.17 L15.24 8.22 L15.67 7.32 L16.08 6.7 L16.56 6.13 L17.1 5.63 L17.71 5.19 L18.36 4.83 L19.05 4.56 L19.77 4.36 L20.5 4.26 L21.25 4.24 L21.99 4.32 L22.71 4.48 L23.41 4.73 L24.08 5.07 L24.7 5.48 L25.27 5.96 L25.77 6.5 L26.21 7.11 L26.67 7.99 L26.92 8.69 L27.08 9.41 L27.16 10.15 L27.16 23.42 L27.87 24.12 L28.34 24.7 L28.9 25.52 L29.37 26.4 L29.74 27.32 L30.01 28.28 L30.15 29.01 L30.24 30.01"/><circle class="pt" cx="21" cy="29.94" r="3.6"/><path d="M21 14.8 V29.32"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z"/><circle class="ko pt" cx="21" cy="29.94" r="3.6"/><path class="ko i" d="M21 14.8 V29.32"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 23.42 V10.4 A6.16 6.16 0 0 1 27.16 10.4 V23.42 A9.24 9.24 0 1 1 14.84 23.42 Z" fill="#F0464E" stroke="#F0464E"/><circle cx="21" cy="29.94" r="3.6" fill="#fff"/><path d="M21 14.8 V29.32" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "bubble", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

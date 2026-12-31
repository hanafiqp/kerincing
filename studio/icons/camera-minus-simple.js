// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "camera-minus-simple",
  label: "Camera minus simple",
  group: "Basic devices",
  story: "Shutter snaps, minus slides",
  color: "#9B5DE5",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "camera-minus",
  line: `<g data-part="base"><path class="s n" d="M22.98 35.48 L8.64 35.45 L8.17 35.36 L7.28 35.03 L6.49 34.48 L6.16 34.15 L5.61 33.36 L5.42 32.92 L5.28 32.47 L5.16 31.52 L5.16 15.68 L5.28 14.73 L5.61 13.84 L6.16 13.05 L6.87 12.42 L7.72 11.98 L8.17 11.84 L9.12 11.72 L12.82 11.72 L15.66 7.46 L16.42 6.83 L17.34 6.49 L17.83 6.44 L24.17 6.44 L25.13 6.63 L25.98 7.11 L26.34 7.46 L29.18 11.72 L32.88 11.72 L33.83 11.84 L34.72 12.17 L35.13 12.42 L35.84 13.05 L36.39 13.84 L36.58 14.28 L36.72 14.73 L36.84 15.68 L36.84 30.04 L35.65 30.16 L34.82 30.12 L33.97 30.19 L32.97 30.11 L31.28 30.18 L29.74 30.12 L28.03 30.29 L27.24 30.56 L26.46 30.9 L25.1 31.88 L24.04 33.17 L23.66 33.91 L23.42 34.69 Z"/><path class="s lt" d="M27.16 23.16 A6.16 6.16 0 0 1 21 29.32 A6.16 6.16 0 0 1 14.84 23.16 A6.16 6.16 0 0 1 21 17 A6.16 6.16 0 0 1 27.16 23.16 Z"/><path d="M22.98 35.48 L9.12 35.48 L8.38 35.41 L7.66 35.2 L7.21 34.99 L6.79 34.72 L6.41 34.41 L5.92 33.85 L5.65 33.43 L5.44 32.98 L5.23 32.26 L5.16 31.52 L5.16 15.68 L5.19 15.18 L5.28 14.7 L5.54 13.99 L5.92 13.35 L6.23 12.97 L6.6 12.63 L7.21 12.21 L7.9 11.91 L8.38 11.79 L8.87 11.73 L12.82 11.72 L15.51 7.65 L16.02 7.11 L16.42 6.83 L16.87 6.63 L17.34 6.49 L17.83 6.44 L24.17 6.44 L24.66 6.49 L25.13 6.63 L25.79 6.97 L26.17 7.28 L26.49 7.65 L29.18 11.72 L32.88 11.72 L33.62 11.79 L34.34 12 L35 12.34 L35.59 12.79 L35.93 13.16 L36.35 13.77 L36.56 14.22 L36.72 14.7 L36.83 15.43 L36.84 30.04"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 15.68 A3.96 3.96 0 0 1 9.12 11.72 h3.7 l2.55 -3.87 A2.99 2.99 0 0 1 17.83 6.44 h6.34 a2.99 2.99 0 0 1 2.46 1.41 l2.55 3.87 h3.7 a3.96 3.96 0 0 1 3.96 3.96 v15.84 a3.96 3.96 0 0 1 -3.96 3.96 h-23.76 A3.96 3.96 0 0 1 5.16 31.52 Z"/><path class="ko i" d="M27.16 23.16 A6.16 6.16 0 0 1 21 29.32 A6.16 6.16 0 0 1 14.84 23.16 A6.16 6.16 0 0 1 21 17 A6.16 6.16 0 0 1 27.16 23.16 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 15.68 A3.96 3.96 0 0 1 9.12 11.72 h3.7 l2.55 -3.87 A2.99 2.99 0 0 1 17.83 6.44 h6.34 a2.99 2.99 0 0 1 2.46 1.41 l2.55 3.87 h3.7 a3.96 3.96 0 0 1 3.96 3.96 v15.84 a3.96 3.96 0 0 1 -3.96 3.96 h-23.76 A3.96 3.96 0 0 1 5.16 31.52 Z" fill="#9B5DE5" stroke="#9B5DE5"/><path d="M27.16 23.16 A6.16 6.16 0 0 1 21 29.32 A6.16 6.16 0 0 1 14.84 23.16 A6.16 6.16 0 0 1 21 17 A6.16 6.16 0 0 1 27.16 23.16 Z" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

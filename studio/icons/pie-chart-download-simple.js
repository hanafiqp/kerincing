// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-download-simple",
  label: "Pie chart download simple",
  group: "Chart actions",
  story: "Slice turns, arrow drops in",
  color: "#FF9F1C",
  accent: "#2FC274",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-download",
  line: `<g data-part="base"><path class="s n" d="M30.71 24.48 L17.92 24.48 L17.92 7.76 L15.97 8.14 L13.62 8.98 L11.45 10.19 L9.88 11.4 L8.16 13.2 L7.01 14.83 L5.9 17.06 L5.18 19.44 L4.93 20.91 L4.84 22.4 L4.89 23.89 L5.1 25.37 L5.76 27.77 L6.34 29.14 L7.06 30.45 L7.91 31.68 L8.87 32.82 L9.95 33.86 L11.12 34.79 L12.38 35.59 L13.71 36.27 L15.1 36.81 L16.54 37.2 L19 37.54 L21 37.51 L23.45 37.11 L25.8 36.3 L25.9 35.82 L25.46 34.81 L25.33 34.28 L25.24 33.2 L25.45 31.59 L25.71 30.52 L26.56 29.11 L27.3 28.3 L28.63 27.34 L30.16 26.77 L30.53 25.36 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M30.9 24.48 L17.92 24.48 L17.92 7.76 L16.93 7.92 L15.96 8.14 L14.3 8.69 L13.38 9.09 L12.49 9.55 L11.64 10.06 L10.82 10.64 L10.04 11.26 L9.3 11.94 L8.62 12.66 L7.98 13.43 L7.39 14.24 L6.86 15.09 L6.39 15.97 L5.98 16.88 L5.62 17.82 L5.27 19.02 L5.03 20.24 L4.9 21.23 L4.84 22.48 L4.86 23.48 L4.96 24.47 L5.11 25.46 L5.4 26.68 L5.71 27.63 L6.18 28.79 L6.62 29.68 L7.12 30.55 L7.83 31.58 L8.46 32.36 L9.31 33.27 L10.24 34.11 L11.02 34.72 L11.85 35.28 L12.94 35.9 L14.07 36.42 L15.01 36.77 L15.96 37.06 L17.18 37.33 L18.42 37.5 L19.42 37.56 L20.67 37.54 L21.67 37.44 L22.9 37.24 L23.87 37 L24.82 36.69 L25.98 36.23"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#2FC274"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#2FC274"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};

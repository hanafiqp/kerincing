// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-check-simple",
  label: "Pie chart check simple",
  group: "Chart actions",
  story: "Slice turns, check lands",
  color: "#FF9F1C",
  accent: "#2FC274",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-check",
  line: `<g data-part="base"><path class="s n" d="M32.21 30.95 L33.21 29.23 L33.81 27.86 L34.26 26.43 L34.64 24.48 L17.92 24.48 L17.92 7.76 L15.97 8.14 L13.62 8.98 L11.87 9.92 L10.26 11.08 L9.15 12.09 L7.85 13.6 L7.01 14.83 L6.3 16.14 L5.73 17.52 L5.29 18.95 L5 20.42 L4.85 21.9 L4.89 23.89 L5.1 25.37 L5.45 26.82 L5.94 28.23 L6.57 29.59 L7.61 31.28 L8.54 32.45 L9.58 33.53 L10.72 34.49 L11.95 35.34 L13.71 36.27 L15.1 36.81 L16.54 37.2 L18.01 37.45 L20 37.56 L21.49 37.47 L22.96 37.22 L23.2 36.7 L23.24 35.67 L23.75 34.2 L24.61 32.89 L24.96 32.5 L25.78 31.83 L27.19 31.08 L27.67 30.89 L28.7 30.66 L29.78 30.61 L30.89 30.77 L32 31.13 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M32.2 30.97 L33.09 29.47 L33.8 27.87 L34.32 26.2 L34.64 24.48 L17.92 24.48 L17.92 7.76 L16.2 8.08 L14.53 8.6 L12.93 9.31 L11.43 10.2 L10.42 10.94 L9.48 11.77 L8.62 12.66 L7.83 13.63 L7.12 14.66 L6.39 15.97 L5.88 17.11 L5.47 18.29 L5.16 19.5 L4.96 20.73 L4.85 21.98 L4.86 23.48 L4.99 24.72 L5.22 25.95 L5.55 27.15 L5.98 28.33 L6.5 29.46 L7.12 30.55 L7.83 31.58 L8.79 32.73 L9.67 33.61 L10.62 34.42 L11.85 35.28 L12.94 35.9 L14.07 36.42 L15.48 36.93 L16.69 37.24 L17.93 37.44 L19.17 37.55 L20.42 37.55 L21.67 37.44 L22.9 37.24"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

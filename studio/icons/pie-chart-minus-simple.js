// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-minus-simple",
  label: "Pie chart minus simple",
  group: "Chart actions",
  story: "Slice turns, minus slides",
  color: "#FF9F1C",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-minus",
  line: `<g data-part="base"><path class="s n" d="M32.74 30.1 L33.42 28.78 L33.97 27.39 L34.38 25.95 L34.64 24.48 L17.92 24.48 L17.92 7.76 L16.45 8.02 L14.54 8.59 L12.73 9.42 L11.04 10.47 L9.51 11.74 L8.16 13.2 L7.01 14.83 L6.1 16.6 L5.42 18.47 L5 20.42 L4.84 22.4 L4.89 23.89 L5.2 25.86 L5.76 27.77 L6.57 29.59 L7.33 30.87 L8.22 32.07 L9.58 33.53 L11.12 34.79 L12.81 35.83 L14.63 36.64 L16.06 37.09 L18.01 37.45 L20 37.56 L21.49 37.47 L22.96 37.22 L23.2 36.63 L23.24 35.47 L23.48 34.33 L24.01 33.28 L25.09 31.89 L26.58 30.89 L27.09 30.62 L28.2 30.24 L30.01 30.12 L32.37 30.12 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M32.85 29.91 L33.42 28.79 L33.97 27.4 L34.38 25.96 L34.64 24.48 L17.92 24.48 L17.92 7.76 L16.93 7.92 L15.96 8.14 L14.3 8.69 L13.38 9.09 L12.49 9.55 L11.02 10.49 L10.04 11.26 L9.13 12.12 L8.29 13.04 L7.53 14.04 L6.86 15.09 L6.17 16.42 L5.71 17.58 L5.34 18.77 L5.07 19.99 L4.9 21.23 L4.84 22.48 L4.88 23.73 L5.03 24.97 L5.28 26.19 L5.63 27.39 L6.08 28.56 L6.74 29.9 L7.39 30.97 L8.14 31.97 L8.96 32.91 L9.86 33.78 L10.82 34.57 L11.85 35.28 L12.94 35.9 L14.07 36.42 L15.48 36.93 L16.69 37.24 L17.93 37.44 L19.17 37.55 L20.42 37.55 L21.67 37.44 L22.9 37.24"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-clock-simple",
  label: "Pie chart clock simple",
  group: "Chart actions",
  story: "Slice turns, hands tick",
  color: "#FF9F1C",
  accent: "#B98CFF",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-clock",
  line: `<g data-part="base"><path class="s n" d="M23.33 24.48 L17.92 24.48 L17.92 7.76 L15.49 8.28 L13.17 9.19 L11.04 10.47 L9.15 12.09 L7.56 14 L6.3 16.14 L5.73 17.52 L5.29 18.95 L4.89 21.4 L4.89 23.89 L5.1 25.37 L5.45 26.82 L5.94 28.23 L6.57 29.59 L7.91 31.68 L9.58 33.53 L10.72 34.49 L11.95 35.34 L13.26 36.06 L14.63 36.64 L17.03 37.3 L19.5 37.56 L19.82 36.95 L19.7 35.31 L19.76 33.66 L19.99 32.03 L20.4 30.44 L20.97 28.89 L21.71 27.42 L22.6 26.04 L23.28 25.17 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M23.66 24.48 L17.92 24.48 L17.92 7.76 L16.93 7.92 L15.96 8.14 L15 8.43 L13.84 8.88 L12.93 9.31 L11.85 9.93 L10.82 10.64 L10.04 11.26 L9.3 11.94 L8.62 12.66 L7.83 13.63 L7.25 14.45 L6.62 15.53 L6.17 16.42 L5.79 17.35 L5.47 18.29 L5.07 19.99 L4.86 21.73 L4.86 23.48 L5.07 25.22 L5.47 26.92 L5.98 28.33 L6.74 29.9 L7.68 31.38 L8.79 32.73 L10.04 33.94 L11.43 35.01 L12.94 35.9 L14.54 36.61 L16.21 37.12 L17.93 37.44 L19.67 37.56"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};

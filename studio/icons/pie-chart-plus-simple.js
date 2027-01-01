// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-plus-simple",
  label: "Pie chart plus simple",
  group: "Chart actions",
  story: "Slice turns, plus spins in",
  color: "#FF9F1C",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-plus",
  line: `<g data-part="base"><path class="s n" d="M32.18 24.48 L17.92 24.48 L17.92 7.76 L16.45 8.02 L14.54 8.59 L12.73 9.42 L11.04 10.47 L9.88 11.4 L8.48 12.82 L7.56 14 L6.53 15.7 L5.9 17.06 L5.42 18.47 L5.08 19.92 L4.89 21.4 L4.84 22.9 L4.95 24.39 L5.2 25.86 L5.76 27.77 L6.57 29.59 L7.33 30.87 L8.22 32.07 L9.22 33.18 L10.33 34.18 L11.95 35.34 L13.26 36.06 L14.63 36.64 L17.03 37.3 L19 37.54 L21 37.51 L22.96 37.22 L23.2 36.53 L23.27 35.17 L23.45 34.51 L23.67 33.87 L24.39 32.69 L25.39 31.71 L26.46 30.89 L27.74 30.35 L28.46 30.22 L29.87 30.13 L30.13 29.72 L30.25 28.31 L30.39 27.59 L30.95 26.31 L31.79 25.24 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M32.39 24.48 L17.92 24.48 L17.92 7.76 L16.44 8.02 L15 8.43 L13.61 8.98 L12.28 9.67 L11.02 10.49 L9.85 11.43 L8.78 12.48 L7.83 13.63 L7.12 14.66 L6.62 15.53 L6.17 16.42 L5.71 17.58 L5.34 18.77 L5.11 19.75 L4.96 20.73 L4.85 21.98 L4.85 23.23 L4.93 24.23 L5.11 25.46 L5.34 26.44 L5.63 27.39 L6.08 28.56 L6.62 29.68 L7.12 30.55 L7.68 31.38 L8.46 32.36 L9.13 33.09 L10.04 33.94 L11.02 34.72 L11.85 35.28 L12.94 35.9 L14.07 36.42 L15.25 36.85 L16.21 37.12 L17.18 37.33 L18.42 37.5 L19.67 37.56 L20.67 37.54 L21.91 37.41 L22.9 37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

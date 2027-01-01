// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-star-simple",
  label: "Pie chart star simple",
  group: "Chart actions",
  story: "Slice turns, star twirls",
  color: "#FF9F1C",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-star",
  line: `<g data-part="base"><path class="s n" d="M31.2 24.48 L17.92 24.48 L17.92 7.76 L15.97 8.14 L13.62 8.98 L11.45 10.19 L9.88 11.4 L8.16 13.2 L7.01 14.83 L6.1 16.6 L5.29 18.95 L4.89 21.4 L4.84 22.9 L4.95 24.39 L5.2 25.86 L5.59 27.3 L6.13 28.69 L6.81 30.02 L7.61 31.28 L8.54 32.45 L9.58 33.53 L10.72 34.49 L11.95 35.34 L13.26 36.06 L14.63 36.64 L16.06 37.09 L17.52 37.39 L19 37.54 L21 37.51 L22.48 37.32 L22.5 36.63 L22.3 35.94 L22.11 34.52 L22.52 32.44 L22.73 31.76 L23.06 31.13 L23.99 30.02 L25.08 29.1 L27.17 28.29 L29.29 27.99 L29.83 27.81 L30.97 25.43 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M31.4 24.48 L17.92 24.48 L17.92 7.76 L16.44 8.02 L15 8.43 L13.38 9.09 L12.06 9.8 L10.82 10.64 L9.48 11.77 L8.45 12.85 L7.39 14.24 L6.86 15.09 L6.28 16.2 L5.79 17.35 L5.47 18.29 L5.16 19.5 L4.99 20.49 L4.88 21.48 L4.84 22.48 L4.86 23.48 L4.99 24.72 L5.22 25.95 L5.47 26.92 L5.88 28.1 L6.28 29.01 L6.74 29.9 L7.26 30.76 L7.83 31.58 L8.62 32.54 L9.31 33.27 L10.24 34.11 L11.23 34.86 L12.07 35.41 L12.94 35.9 L14.07 36.42 L15.25 36.85 L16.21 37.12 L17.18 37.33 L18.42 37.5 L19.67 37.56 L20.67 37.54 L21.67 37.44 L22.65 37.29"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

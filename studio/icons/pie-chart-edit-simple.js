// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-edit-simple",
  label: "Pie chart edit simple",
  group: "Chart actions",
  story: "Slice turns, pencil scribbles",
  color: "#FF9F1C",
  accent: "#5B7CFF",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-edit",
  line: `<g data-part="base"><path class="s n" d="M34.64 24.48 L17.92 24.48 L17.92 7.76 L16.45 8.02 L15.01 8.43 L13.62 8.98 L12.3 9.66 L11.04 10.47 L9.88 11.4 L8.81 12.45 L7.56 14 L6.76 15.26 L6.1 16.6 L5.42 18.47 L5.08 19.92 L4.89 21.4 L4.84 22.9 L4.95 24.39 L5.31 26.34 L5.76 27.77 L6.57 29.59 L7.33 30.87 L8.22 32.07 L9.22 33.18 L10.72 34.49 L11.95 35.34 L13.71 36.27 L16.06 37.09 L18.01 37.45 L20.5 37.55 L22.96 37.22 L24.38 35 L26.97 32.29 L27.5 31.88 L28.27 30.99 L29.13 30.21 L30.29 28.96 L30.75 28.62 L31.12 28.14 L34.06 25.3 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M34.64 24.48 L17.92 24.48 L17.92 7.76 L16.69 7.97 L15.24 8.35 L14.07 8.78 L12.93 9.31 L11.85 9.93 L10.82 10.64 L9.85 11.43 L8.78 12.48 L7.98 13.43 L7.25 14.45 L6.62 15.53 L6.17 16.42 L5.71 17.58 L5.34 18.77 L5.07 19.99 L4.93 20.98 L4.84 22.23 L4.86 23.48 L4.99 24.72 L5.16 25.71 L5.47 26.92 L5.79 27.86 L6.28 29.01 L6.86 30.12 L7.39 30.97 L8.14 31.97 L8.96 32.91 L9.86 33.78 L10.82 34.57 L11.85 35.28 L12.94 35.9 L13.84 36.32 L14.77 36.69 L15.96 37.06 L17.18 37.33 L18.42 37.5 L19.67 37.56 L20.67 37.54 L21.91 37.41 L23.14 37.18"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};

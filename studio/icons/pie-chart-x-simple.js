// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-x-simple",
  label: "Pie chart x simple",
  group: "Chart actions",
  story: "Slice turns, x shakes no",
  color: "#FF9F1C",
  accent: "#FF5263",
  body: "ui",
  size: 0.5,
  simple: "pie-chart-x",
  line: `<g data-part="base"><path class="s n" d="M34.48 25.46 L34.64 24.48 L17.92 24.48 L17.92 7.76 L15.97 8.14 L14.08 8.78 L12.3 9.66 L10.64 10.77 L9.15 12.09 L7.85 13.6 L7.01 14.83 L6.1 16.6 L5.42 18.47 L5 20.42 L4.84 22.4 L4.95 24.39 L5.31 26.34 L5.94 28.23 L6.81 30.02 L7.91 31.68 L9.22 33.18 L10.72 34.49 L12.38 35.59 L14.17 36.46 L16.06 37.09 L18.01 37.45 L20.5 37.55 L22.48 37.32 L24.41 36.83 L26.7 35.87 L26.45 35.32 L25.95 34.67 L25.68 34.03 L25.26 32.63 L25.12 31.9 L25.12 31.18 L25.62 29.11 L26.7 27.29 L27.2 26.78 L28.34 25.94 L29.65 25.38 L30.34 25.21 L32.5 25.21 L33.91 25.61 Z"/><path class="s" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/><path d="M34.43 25.71 L34.64 24.48 L17.92 24.48 L17.92 7.76 L16.44 8.02 L15 8.43 L13.84 8.88 L12.49 9.55 L11.22 10.34 L10.04 11.26 L8.95 12.3 L7.98 13.43 L7.25 14.45 L6.62 15.53 L6.07 16.65 L5.62 17.82 L5.27 19.02 L5.03 20.24 L4.88 21.48 L4.84 22.73 L4.9 23.98 L5.07 25.22 L5.34 26.44 L5.71 27.63 L6.18 28.79 L6.86 30.12 L7.54 31.17 L8.29 32.16 L9.13 33.09 L10.04 33.94 L11.02 34.72 L12.07 35.41 L13.39 36.12 L14.54 36.61 L15.72 37 L16.94 37.29 L18.17 37.47 L19.42 37.56 L20.67 37.54 L21.91 37.41 L23.14 37.18 L24.35 36.85 L25.52 36.42 L26.65 35.9"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z"/><path class="b" d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M17.92 7.76 A14.96 14.96 0 1 0 34.64 24.48 H17.92 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M24.52 5.12 A13.2 13.2 0 0 1 37.72 18.32 H24.52 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", sfx: "glide", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};

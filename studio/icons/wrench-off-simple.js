// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wrench-off-simple",
  label: "Wrench off simple",
  group: "Basic tools",
  story: "Wrench turns, line strikes it out",
  color: "#3D8BFF",
  accent: "#FF5263",
  body: "metal",
  size: 0.9,
  simple: "wrench-off",
  line: `<g data-part="base"><path class="s" d="M22.96 32.13 L14.16 40.91 L13.63 41.37 L13.06 41.74 L12.46 42.03 L11.61 42.28 L10.73 42.37 L9.86 42.31 L9 42.1 L8.39 41.85 L7.62 41.37 L7.09 40.91 L6.63 40.38 L6.15 39.61 L5.9 39 L5.69 38.14 L5.63 37.27 L5.72 36.39 L5.97 35.54 L6.26 34.94 L6.63 34.37 L7.09 33.84 L15.85 25.08"/><path class="s" d="M20.59 11.41 L21.16 10.65 L21.8 9.94 L22.5 9.28 L23.24 8.68 L24.02 8.15 L24.84 7.69 L25.69 7.3 L26.78 6.91 L27.68 6.68 L28.83 6.5 L29.76 6.44 L30.69 6.45 L31.62 6.54 L32.55 6.7 L33.47 6.95 L34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 L41.07 14.53 L41.31 15.45 L41.47 16.38 L41.56 17.31 L41.57 18.24 L41.51 19.17 L41.32 20.32 L41.09 21.22 L40.7 22.31 L40.31 23.16 L39.85 23.98 L39.32 24.76 L38.72 25.5 L38.06 26.2 L37.35 26.84 L36.59 27.41"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 C42.42 17.81 41.51 22.6 38.4 25.86 C35.29 29.13 30.55 30.28 26.3 28.79 L14.16 40.91 C12.21 42.86 9.04 42.86 7.09 40.91 C5.14 38.96 5.14 35.79 7.09 33.84 L19.18 21.75 C17.72 17.45 18.87 12.71 22.14 9.6 C25.4 6.49 30.19 5.58 34.38 7.27 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 C42.42 17.81 41.51 22.6 38.4 25.86 C35.29 29.13 30.55 30.28 26.3 28.79 L14.16 40.91 C12.21 42.86 9.04 42.86 7.09 40.91 C5.14 38.96 5.14 35.79 7.09 33.84 L19.18 21.75 C17.72 17.45 18.87 12.71 22.14 9.6 C25.4 6.49 30.19 5.58 34.38 7.27 Z" fill="#3D8BFF" stroke="#3D8BFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [13.75, 13.75], amp: 12, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "100% 0%", sfx: "off", delay: 150}],
};

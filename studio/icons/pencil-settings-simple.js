// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-settings-simple",
  label: "Pencil settings simple",
  group: "Find & link",
  story: "Pencil scribbles, gear turns",
  color: "#FFC234",
  accent: "#B98CFF",
  body: "wood",
  size: 0.4,
  simple: "pencil-settings",
  line: `<g data-part="pencil"><path class="s n" d="M21.98 31.52 L16 37.5 L5 40 L7.5 28.5 L29 5.5 L38.5 15 L29.36 24.14 L28.59 24.46 L27.68 24.62 L26.88 24.99 L26.49 25.19 L25.11 26.28 L24.1 27.71 L23.94 28.12 L22.87 30 L22.6 30.36 L22.27 31.16 Z"/><path d="M21.98 31.52 L16 37.5 L5 40 L7.5 28.5 L29 5.5 L38.5 15 L29.36 24.14 M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="s ac" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path class="ko i" d="M23 11.5 L32.5 21"/></g><path class="gap b" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/><g data-part="mark"><path class="i" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M23 11.5 L32.5 21" fill="none" stroke="#fff"/></g><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {pencil: null, mark: null},
  motion: [{verb: "slide", by: [4, 0], hold: 50, sfx: "rasp", part: "pencil"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 900, sfx: "cog", delay: 150}],
};

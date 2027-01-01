// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-iso-simple",
  label: "File ISO simple",
  group: "File types",
  story: "Spins like a disc",
  color: "#8B6CFF",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.30000000000000004,
  simple: "file-iso",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M6.1 27.5 L6.1 42 M23.64 29.71 L22.44 28.43 L20.67 27.66 L18.66 27.53 L16.75 28.08 L15.32 29.19 L14.6 30.68 L14.74 32.26 L15.7 33.65 L17.32 34.6 L19.3 34.94 L21.28 34.99 L22.9 35.94 L23.86 37.34 L24 38.92 L23.28 40.4 L21.85 41.52 L19.94 42.06 L17.93 41.94 L16.16 41.17 L14.96 39.89 M37.2 27.5 L38.42 27.75 L39.55 28.47 L40.52 29.62 L41.27 31.13 L41.74 32.87 L41.9 34.75 L41.74 36.63 L41.27 38.38 L40.52 39.88 L39.55 41.03 L38.42 41.75 L37.2 42 L35.98 41.75 L34.85 41.03 L33.88 39.88 L33.13 38.38 L32.66 36.63 L32.5 34.75 L32.66 32.87 L33.13 31.13 L33.88 29.62 L34.85 28.47 L35.98 27.75 L37.2 27.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M6.1 27.5 L6.1 42"/><path class="i" d="M23.64 29.71 L22.44 28.43 L20.67 27.66 L18.66 27.53 L16.75 28.08 L15.32 29.19 L14.6 30.68 L14.74 32.26 L15.7 33.65 L17.32 34.6 L19.3 34.94 L21.28 34.99 L22.9 35.94 L23.86 37.34 L24 38.92 L23.28 40.4 L21.85 41.52 L19.94 42.06 L17.93 41.94 L16.16 41.17 L14.96 39.89"/><path class="i" d="M37.2 27.5 L38.42 27.75 L39.55 28.47 L40.52 29.62 L41.27 31.13 L41.74 32.87 L41.9 34.75 L41.74 36.63 L41.27 38.38 L40.52 39.88 L39.55 41.03 L38.42 41.75 L37.2 42 L35.98 41.75 L34.85 41.03 L33.88 39.88 L33.13 38.38 L32.66 36.63 L32.5 34.75 L32.66 32.87 L33.13 31.13 L33.88 29.62 L34.85 28.47 L35.98 27.75 L37.2 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#8B6CFF" stroke="#8B6CFF"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M6.1 27.5 L6.1 42" fill="none" stroke="#8B6CFF"/><path d="M23.64 29.71 L22.44 28.43 L20.67 27.66 L18.66 27.53 L16.75 28.08 L15.32 29.19 L14.6 30.68 L14.74 32.26 L15.7 33.65 L17.32 34.6 L19.3 34.94 L21.28 34.99 L22.9 35.94 L23.86 37.34 L24 38.92 L23.28 40.4 L21.85 41.52 L19.94 42.06 L17.93 41.94 L16.16 41.17 L14.96 39.89" fill="none" stroke="#8B6CFF"/><path d="M37.2 27.5 L38.42 27.75 L39.55 28.47 L40.52 29.62 L41.27 31.13 L41.74 32.87 L41.9 34.75 L41.74 36.63 L41.27 38.38 L40.52 39.88 L39.55 41.03 L38.42 41.75 L37.2 42 L35.98 41.75 L34.85 41.03 L33.88 39.88 L33.13 38.38 L32.66 36.63 L32.5 34.75 L32.66 32.87 L33.13 31.13 L33.88 29.62 L34.85 28.47 L35.98 27.75 L37.2 27.5" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "reed"}],
};

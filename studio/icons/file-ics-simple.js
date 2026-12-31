// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-ics-simple",
  label: "File ICS simple",
  group: "File types",
  story: "Marks the date",
  color: "#FF6B5E",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.2,
  simple: "file-ics",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M6.1 27.5 L6.1 42 M24 29.5 L22.82 28.48 L21.47 27.86 L20.04 27.7 L18.62 27.99 L17.3 28.72 L16.18 29.85 L15.32 31.29 L14.78 32.96 L14.6 34.75 L14.78 36.54 L15.32 38.21 L16.18 39.65 L17.3 40.78 L18.62 41.51 L20.04 41.8 L21.47 41.64 L22.82 41.02 L24 40 M41.54 29.71 L40.34 28.43 L38.57 27.66 L36.56 27.53 L34.65 28.08 L33.22 29.19 L32.5 30.68 L32.64 32.26 L33.6 33.65 L35.22 34.6 L37.2 34.94 L39.18 34.99 L40.8 35.94 L41.76 37.34 L41.9 38.92 L41.18 40.4 L39.75 41.52 L37.84 42.06 L35.83 41.94 L34.06 41.17 L32.86 39.89"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M6.1 27.5 L6.1 42"/><path class="i" d="M24 29.5 L22.82 28.48 L21.47 27.86 L20.04 27.7 L18.62 27.99 L17.3 28.72 L16.18 29.85 L15.32 31.29 L14.78 32.96 L14.6 34.75 L14.78 36.54 L15.32 38.21 L16.18 39.65 L17.3 40.78 L18.62 41.51 L20.04 41.8 L21.47 41.64 L22.82 41.02 L24 40"/><path class="i" d="M41.54 29.71 L40.34 28.43 L38.57 27.66 L36.56 27.53 L34.65 28.08 L33.22 29.19 L32.5 30.68 L32.64 32.26 L33.6 33.65 L35.22 34.6 L37.2 34.94 L39.18 34.99 L40.8 35.94 L41.76 37.34 L41.9 38.92 L41.18 40.4 L39.75 41.52 L37.84 42.06 L35.83 41.94 L34.06 41.17 L32.86 39.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M6.1 27.5 L6.1 42" fill="none" stroke="#FF6B5E"/><path d="M24 29.5 L22.82 28.48 L21.47 27.86 L20.04 27.7 L18.62 27.99 L17.3 28.72 L16.18 29.85 L15.32 31.29 L14.78 32.96 L14.6 34.75 L14.78 36.54 L15.32 38.21 L16.18 39.65 L17.3 40.78 L18.62 41.51 L20.04 41.8 L21.47 41.64 L22.82 41.02 L24 40" fill="none" stroke="#FF6B5E"/><path d="M41.54 29.71 L40.34 28.43 L38.57 27.66 L36.56 27.53 L34.65 28.08 L33.22 29.19 L32.5 30.68 L32.64 32.26 L33.6 33.65 L35.22 34.6 L37.2 34.94 L39.18 34.99 L40.8 35.94 L41.76 37.34 L41.9 38.92 L41.18 40.4 L39.75 41.52 L37.84 42.06 L35.83 41.94 L34.06 41.17 L32.86 39.89" fill="none" stroke="#FF6B5E"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "bike-bell"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-csv-simple",
  label: "File CSV simple",
  group: "File types",
  story: "Commas line up",
  color: "#2FA85A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.2,
  simple: "file-csv",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.6 29.5 L12.42 28.48 L11.07 27.86 L9.64 27.7 L8.22 27.99 L6.9 28.72 L5.78 29.85 L4.92 31.29 L4.38 32.96 L4.2 34.75 L4.38 36.54 L4.92 38.21 L5.78 39.65 L6.9 40.78 L8.22 41.51 L9.64 41.8 L11.07 41.64 L12.42 41.02 L13.6 40 M28.34 29.71 L27.14 28.43 L25.37 27.66 L23.36 27.53 L21.45 28.08 L20.02 29.19 L19.3 30.68 L19.44 32.26 L20.4 33.65 L22.02 34.6 L24 34.94 L25.98 34.99 L27.6 35.94 L28.56 37.34 L28.7 38.92 L27.98 40.4 L26.55 41.52 L24.64 42.06 L22.63 41.94 L20.86 41.17 L19.66 39.89 M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.6 29.5 L12.42 28.48 L11.07 27.86 L9.64 27.7 L8.22 27.99 L6.9 28.72 L5.78 29.85 L4.92 31.29 L4.38 32.96 L4.2 34.75 L4.38 36.54 L4.92 38.21 L5.78 39.65 L6.9 40.78 L8.22 41.51 L9.64 41.8 L11.07 41.64 L12.42 41.02 L13.6 40"/><path class="i" d="M28.34 29.71 L27.14 28.43 L25.37 27.66 L23.36 27.53 L21.45 28.08 L20.02 29.19 L19.3 30.68 L19.44 32.26 L20.4 33.65 L22.02 34.6 L24 34.94 L25.98 34.99 L27.6 35.94 L28.56 37.34 L28.7 38.92 L27.98 40.4 L26.55 41.52 L24.64 42.06 L22.63 41.94 L20.86 41.17 L19.66 39.89"/><path class="i" d="M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#2FA85A" stroke="#2FA85A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.6 29.5 L12.42 28.48 L11.07 27.86 L9.64 27.7 L8.22 27.99 L6.9 28.72 L5.78 29.85 L4.92 31.29 L4.38 32.96 L4.2 34.75 L4.38 36.54 L4.92 38.21 L5.78 39.65 L6.9 40.78 L8.22 41.51 L9.64 41.8 L11.07 41.64 L12.42 41.02 L13.6 40" fill="none" stroke="#2FA85A"/><path d="M28.34 29.71 L27.14 28.43 L25.37 27.66 L23.36 27.53 L21.45 28.08 L20.02 29.19 L19.3 30.68 L19.44 32.26 L20.4 33.65 L22.02 34.6 L24 34.94 L25.98 34.99 L27.6 35.94 L28.56 37.34 L28.7 38.92 L27.98 40.4 L26.55 41.52 L24.64 42.06 L22.63 41.94 L20.86 41.17 L19.66 39.89" fill="none" stroke="#2FA85A"/><path d="M34.4 27.5 L39.1 42 L43.8 27.5" fill="none" stroke="#2FA85A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "shaker"}],
};

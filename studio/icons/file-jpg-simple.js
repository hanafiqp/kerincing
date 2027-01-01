// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-jpg-simple",
  label: "File JPG simple",
  group: "File types",
  story: "Snaps a picture",
  color: "#E0559B",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.5,
  simple: "file-jpg",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.6 27.5 L13.6 37.42 L13.55 38.22 L13.14 39.5 L12.32 40.6 L11.19 41.42 L9.83 41.9 L8.38 41.98 L6.98 41.66 L5.74 40.97 L4.78 39.97 L4.2 38.75 M19.3 42 L19.3 27.5 M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89 M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98 M39.77 35.7 L43.74 35.7"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.6 27.5 L13.6 37.42 L13.55 38.22 L13.14 39.5 L12.32 40.6 L11.19 41.42 L9.83 41.9 L8.38 41.98 L6.98 41.66 L5.74 40.97 L4.78 39.97 L4.2 38.75"/><path class="i" d="M19.3 42 L19.3 27.5"/><path class="i" d="M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89"/><path class="i" d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98"/><path class="i" d="M39.77 35.7 L43.74 35.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#E0559B" stroke="#E0559B"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.6 27.5 L13.6 37.42 L13.55 38.22 L13.14 39.5 L12.32 40.6 L11.19 41.42 L9.83 41.9 L8.38 41.98 L6.98 41.66 L5.74 40.97 L4.78 39.97 L4.2 38.75" fill="none" stroke="#E0559B"/><path d="M19.3 42 L19.3 27.5" fill="none" stroke="#E0559B"/><path d="M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89" fill="none" stroke="#E0559B"/><path d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98" fill="none" stroke="#E0559B"/><path d="M39.77 35.7 L43.74 35.7" fill="none" stroke="#E0559B"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "shutter"}],
};

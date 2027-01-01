// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-log-simple",
  label: "File LOG simple",
  group: "File types",
  story: "Writes it all down",
  color: "#8A7B6A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.2,
  simple: "file-log",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42 L13.6 42 M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5 M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98 M39.77 35.7 L43.74 35.7"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L4.2 42 L13.6 42"/><path class="i" d="M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5"/><path class="i" d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98"/><path class="i" d="M39.77 35.7 L43.74 35.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#8A7B6A" stroke="#8A7B6A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42 L13.6 42" fill="none" stroke="#8A7B6A"/><path d="M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5" fill="none" stroke="#8A7B6A"/><path d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98" fill="none" stroke="#8A7B6A"/><path d="M39.77 35.7 L43.74 35.7" fill="none" stroke="#8A7B6A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "crunch"}],
};

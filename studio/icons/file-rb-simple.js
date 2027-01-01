// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-rb-simple",
  label: "File RB simple",
  group: "File types",
  story: "Glints like a gem",
  color: "#D93A4E",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.30000000000000004,
  simple: "file-rb",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5 M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89 M13.38 36.09 L19.75 42 M28.25 27.5 L28.25 42 M28.25 27.5 L35.2 27.5 L36.03 27.55 L37.58 27.97 L38.85 28.76 L39.68 29.82 L39.96 31.03 L39.68 32.24 L38.85 33.3 L37.58 34.09 L36.03 34.51 L28.25 34.56 M28.25 34.56 L35.97 34.56 L37.1 34.62 L38.74 35.06 L40.08 35.89 L40.95 37.01 L41.25 38.28 L40.95 39.55 L40.08 40.67 L38.74 41.5 L37.1 41.94 L28.25 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M6.75 42 L6.75 27.5"/><path class="i" d="M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89"/><path class="i" d="M13.38 36.09 L19.75 42"/><path class="i" d="M28.25 27.5 L28.25 42"/><path class="i" d="M28.25 27.5 L35.2 27.5 L36.03 27.55 L37.58 27.97 L38.85 28.76 L39.68 29.82 L39.96 31.03 L39.68 32.24 L38.85 33.3 L37.58 34.09 L36.03 34.51 L28.25 34.56"/><path class="i" d="M28.25 34.56 L35.97 34.56 L37.1 34.62 L38.74 35.06 L40.08 35.89 L40.95 37.01 L41.25 38.28 L40.95 39.55 L40.08 40.67 L38.74 41.5 L37.1 41.94 L28.25 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#D93A4E" stroke="#D93A4E"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5" fill="none" stroke="#D93A4E"/><path d="M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89" fill="none" stroke="#D93A4E"/><path d="M13.38 36.09 L19.75 42" fill="none" stroke="#D93A4E"/><path d="M28.25 27.5 L28.25 42" fill="none" stroke="#D93A4E"/><path d="M28.25 27.5 L35.2 27.5 L36.03 27.55 L37.58 27.97 L38.85 28.76 L39.68 29.82 L39.96 31.03 L39.68 32.24 L38.85 33.3 L37.58 34.09 L36.03 34.51 L28.25 34.56" fill="none" stroke="#D93A4E"/><path d="M28.25 34.56 L35.97 34.56 L37.1 34.62 L38.74 35.06 L40.08 35.89 L40.95 37.01 L41.25 38.28 L40.95 39.55 L40.08 40.67 L38.74 41.5 L37.1 41.94 L28.25 42" fill="none" stroke="#D93A4E"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "ice"}],
};

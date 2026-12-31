// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-rs-simple",
  label: "File RS simple",
  group: "File types",
  story: "Gears bite",
  color: "#B9683A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.35000000000000003,
  simple: "file-rs",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5 M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89 M13.38 36.09 L19.75 42 M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M6.75 42 L6.75 27.5"/><path class="i" d="M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89"/><path class="i" d="M13.38 36.09 L19.75 42"/><path class="i" d="M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#B9683A" stroke="#B9683A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5" fill="none" stroke="#B9683A"/><path d="M6.75 27.5 L13.91 27.5 L14.93 27.56 L16.63 27.98 L18.08 28.76 L19.13 29.81 L19.68 31.05 L19.68 32.35 L19.13 33.58 L18.08 34.64 L16.63 35.41 L14.93 35.83 L6.75 35.89" fill="none" stroke="#B9683A"/><path d="M13.38 36.09 L19.75 42" fill="none" stroke="#B9683A"/><path d="M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89" fill="none" stroke="#B9683A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "motor"}],
};

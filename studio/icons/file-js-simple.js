// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-js-simple",
  label: "File JS simple",
  group: "File types",
  story: "Runs at once",
  color: "#F0B81F",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.25,
  simple: "file-js",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M19.75 27.5 L19.75 37.42 L19.69 38.22 L19.11 39.5 L17.98 40.6 L16.41 41.42 L14.54 41.9 L12.54 41.98 L10.59 41.66 L8.88 40.97 L7.56 39.97 L6.75 38.75 M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M19.75 27.5 L19.75 37.42 L19.69 38.22 L19.11 39.5 L17.98 40.6 L16.41 41.42 L14.54 41.9 L12.54 41.98 L10.59 41.66 L8.88 40.97 L7.56 39.97 L6.75 38.75"/><path class="i" d="M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#F0B81F" stroke="#F0B81F"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M19.75 27.5 L19.75 37.42 L19.69 38.22 L19.11 39.5 L17.98 40.6 L16.41 41.42 L14.54 41.9 L12.54 41.98 L10.59 41.66 L8.88 40.97 L7.56 39.97 L6.75 38.75" fill="none" stroke="#F0B81F"/><path d="M40.75 29.71 L39.1 28.43 L36.65 27.66 L33.86 27.53 L31.23 28.08 L29.24 29.19 L28.25 30.68 L28.44 32.26 L29.78 33.65 L32.01 34.6 L34.75 34.94 L37.49 34.99 L39.72 35.94 L41.06 37.34 L41.25 38.92 L40.26 40.4 L38.27 41.52 L35.64 42.06 L32.85 41.94 L30.4 41.17 L28.75 39.89" fill="none" stroke="#F0B81F"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "boing"}],
};

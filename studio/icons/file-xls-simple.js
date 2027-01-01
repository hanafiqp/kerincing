// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-xls-simple",
  label: "File XLS simple",
  group: "File types",
  story: "Adds the cells",
  color: "#1F9D55",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.30000000000000004,
  simple: "file-xls",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L13.6 42 M13.6 27.5 L4.2 42 M19.3 27.5 L19.3 42 L28.7 42 M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L13.6 42"/><path class="i" d="M13.6 27.5 L4.2 42"/><path class="i" d="M19.3 27.5 L19.3 42 L28.7 42"/><path class="i" d="M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#1F9D55" stroke="#1F9D55"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L13.6 42" fill="none" stroke="#1F9D55"/><path d="M13.6 27.5 L4.2 42" fill="none" stroke="#1F9D55"/><path d="M19.3 27.5 L19.3 42 L28.7 42" fill="none" stroke="#1F9D55"/><path d="M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89" fill="none" stroke="#1F9D55"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "add"}],
};

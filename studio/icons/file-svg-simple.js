// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-svg-simple",
  label: "File SVG simple",
  group: "File types",
  story: "Scales up and down",
  color: "#FF9A2E",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.25,
  simple: "file-svg",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89 M19.3 27.5 L24 42 L28.7 27.5 M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98 M39.77 35.7 L43.74 35.7"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89"/><path class="i" d="M19.3 27.5 L24 42 L28.7 27.5"/><path class="i" d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98"/><path class="i" d="M39.77 35.7 L43.74 35.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#FF9A2E" stroke="#FF9A2E"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89" fill="none" stroke="#FF9A2E"/><path d="M19.3 27.5 L24 42 L28.7 27.5" fill="none" stroke="#FF9A2E"/><path d="M42.3 29.5 L41.15 28.36 L39.83 27.77 L38.45 27.77 L37.12 28.36 L35.97 29.49 L35.09 31.08 L34.55 32.98 L34.4 35.02 L34.65 37.05 L35.29 38.88 L36.25 40.35 L37.46 41.35 L38.81 41.79 L40.19 41.63 L41.48 40.88 L42.57 39.61 L43.36 37.93 L43.8 35.98" fill="none" stroke="#FF9A2E"/><path d="M39.77 35.7 L43.74 35.7" fill="none" stroke="#FF9A2E"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "whistle"}],
};

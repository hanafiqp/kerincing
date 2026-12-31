// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-sql-simple",
  label: "File SQL simple",
  group: "File types",
  story: "Asks the table",
  color: "#E08A2E",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.45,
  simple: "file-sql",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89 M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5 M25.44 37.61 L28.57 42.57 M34.4 27.5 L34.4 42 L43.8 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89"/><path class="i" d="M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5"/><path class="i" d="M25.44 37.61 L28.57 42.57"/><path class="i" d="M34.4 27.5 L34.4 42 L43.8 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#E08A2E" stroke="#E08A2E"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.24 29.71 L12.04 28.43 L10.27 27.66 L8.26 27.53 L6.35 28.08 L4.92 29.19 L4.2 30.68 L4.34 32.26 L5.3 33.65 L6.92 34.6 L8.9 34.94 L10.88 34.99 L12.5 35.94 L13.46 37.34 L13.6 38.92 L12.88 40.4 L11.45 41.52 L9.54 42.06 L7.53 41.94 L5.76 41.17 L4.56 39.89" fill="none" stroke="#E08A2E"/><path d="M24 27.5 L25.22 27.75 L26.35 28.47 L27.32 29.62 L28.07 31.13 L28.54 32.87 L28.7 34.75 L28.54 36.63 L28.07 38.38 L27.32 39.88 L26.35 41.03 L25.22 41.75 L24 42 L22.78 41.75 L21.65 41.03 L20.68 39.88 L19.93 38.38 L19.46 36.63 L19.3 34.75 L19.46 32.87 L19.93 31.13 L20.68 29.62 L21.65 28.47 L22.78 27.75 L24 27.5" fill="none" stroke="#E08A2E"/><path d="M25.44 37.61 L28.57 42.57" fill="none" stroke="#E08A2E"/><path d="M34.4 27.5 L34.4 42 L43.8 42" fill="none" stroke="#E08A2E"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "query"}],
};

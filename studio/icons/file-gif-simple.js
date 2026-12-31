// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-gif-simple",
  label: "File GIF simple",
  group: "File types",
  story: "Loops three frames",
  color: "#9B5CF6",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.30000000000000004,
  simple: "file-gif",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M14 29.5 L12.85 28.36 L11.53 27.77 L10.15 27.77 L8.82 28.36 L7.67 29.49 L6.79 31.08 L6.25 32.98 L6.1 35.02 L6.35 37.05 L6.99 38.88 L7.95 40.35 L9.16 41.35 L10.51 41.79 L11.89 41.63 L13.18 40.88 L14.27 39.61 L15.06 37.93 L15.5 35.98 M11.47 35.7 L15.44 35.7 M24 27.5 L24 42 M41.9 27.5 L32.5 27.5 L32.5 42 M32.5 34.56 L40.27 34.56"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M14 29.5 L12.85 28.36 L11.53 27.77 L10.15 27.77 L8.82 28.36 L7.67 29.49 L6.79 31.08 L6.25 32.98 L6.1 35.02 L6.35 37.05 L6.99 38.88 L7.95 40.35 L9.16 41.35 L10.51 41.79 L11.89 41.63 L13.18 40.88 L14.27 39.61 L15.06 37.93 L15.5 35.98"/><path class="i" d="M11.47 35.7 L15.44 35.7"/><path class="i" d="M24 27.5 L24 42"/><path class="i" d="M41.9 27.5 L32.5 27.5 L32.5 42"/><path class="i" d="M32.5 34.56 L40.27 34.56"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#9B5CF6" stroke="#9B5CF6"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M14 29.5 L12.85 28.36 L11.53 27.77 L10.15 27.77 L8.82 28.36 L7.67 29.49 L6.79 31.08 L6.25 32.98 L6.1 35.02 L6.35 37.05 L6.99 38.88 L7.95 40.35 L9.16 41.35 L10.51 41.79 L11.89 41.63 L13.18 40.88 L14.27 39.61 L15.06 37.93 L15.5 35.98" fill="none" stroke="#9B5CF6"/><path d="M11.47 35.7 L15.44 35.7" fill="none" stroke="#9B5CF6"/><path d="M24 27.5 L24 42" fill="none" stroke="#9B5CF6"/><path d="M41.9 27.5 L32.5 27.5 L32.5 42" fill="none" stroke="#9B5CF6"/><path d="M32.5 34.56 L40.27 34.56" fill="none" stroke="#9B5CF6"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "loop"}],
};

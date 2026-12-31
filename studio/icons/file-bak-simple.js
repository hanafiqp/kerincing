// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-bak-simple",
  label: "File BAK simple",
  group: "File types",
  story: "Tucked away safe",
  color: "#6FA0B8",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.35000000000000003,
  simple: "file-bak",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42 M4.2 27.5 L9.23 27.5 L9.82 27.55 L10.95 27.97 L11.86 28.76 L12.46 29.82 L12.67 31.03 L12.46 32.24 L11.86 33.3 L10.95 34.09 L9.82 34.51 L4.2 34.56 M4.2 34.56 L9.78 34.56 L10.6 34.62 L11.79 35.06 L12.75 35.89 L13.38 37.01 L13.6 38.28 L13.38 39.55 L12.75 40.67 L11.79 41.5 L10.6 41.94 L4.2 42 M19.3 42 L24 27.5 L28.7 42 M21.02 37.42 L26.98 37.42 M34.4 27.5 L34.4 42 M43.44 27.5 L34.76 36.28 M37.47 33.61 L43.8 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L4.2 42"/><path class="i" d="M4.2 27.5 L9.23 27.5 L9.82 27.55 L10.95 27.97 L11.86 28.76 L12.46 29.82 L12.67 31.03 L12.46 32.24 L11.86 33.3 L10.95 34.09 L9.82 34.51 L4.2 34.56"/><path class="i" d="M4.2 34.56 L9.78 34.56 L10.6 34.62 L11.79 35.06 L12.75 35.89 L13.38 37.01 L13.6 38.28 L13.38 39.55 L12.75 40.67 L11.79 41.5 L10.6 41.94 L4.2 42"/><path class="i" d="M19.3 42 L24 27.5 L28.7 42"/><path class="i" d="M21.02 37.42 L26.98 37.42"/><path class="i" d="M34.4 27.5 L34.4 42"/><path class="i" d="M43.44 27.5 L34.76 36.28"/><path class="i" d="M37.47 33.61 L43.8 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#6FA0B8" stroke="#6FA0B8"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42" fill="none" stroke="#6FA0B8"/><path d="M4.2 27.5 L9.23 27.5 L9.82 27.55 L10.95 27.97 L11.86 28.76 L12.46 29.82 L12.67 31.03 L12.46 32.24 L11.86 33.3 L10.95 34.09 L9.82 34.51 L4.2 34.56" fill="none" stroke="#6FA0B8"/><path d="M4.2 34.56 L9.78 34.56 L10.6 34.62 L11.79 35.06 L12.75 35.89 L13.38 37.01 L13.6 38.28 L13.38 39.55 L12.75 40.67 L11.79 41.5 L10.6 41.94 L4.2 42" fill="none" stroke="#6FA0B8"/><path d="M19.3 42 L24 27.5 L28.7 42" fill="none" stroke="#6FA0B8"/><path d="M21.02 37.42 L26.98 37.42" fill="none" stroke="#6FA0B8"/><path d="M34.4 27.5 L34.4 42" fill="none" stroke="#6FA0B8"/><path d="M43.44 27.5 L34.76 36.28" fill="none" stroke="#6FA0B8"/><path d="M37.47 33.61 L43.8 42" fill="none" stroke="#6FA0B8"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "drop"}],
};

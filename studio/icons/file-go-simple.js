// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-go-simple",
  label: "File GO simple",
  group: "File types",
  story: "Off it goes",
  color: "#22B4D8",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.2,
  simple: "file-go",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M17.68 29.5 L16.09 28.36 L14.26 27.77 L12.35 27.77 L10.52 28.36 L8.92 29.49 L7.7 31.08 L6.96 32.98 L6.75 35.02 L7.1 37.05 L7.98 38.88 L9.31 40.35 L10.98 41.35 L12.85 41.79 L14.76 41.63 L16.54 40.88 L18.05 39.61 L19.15 37.93 L19.75 35.98 M14.18 35.7 L19.67 35.7 M34.75 27.5 L36.43 27.75 L38 28.47 L39.35 29.62 L40.38 31.13 L41.03 32.87 L41.25 34.75 L41.03 36.63 L40.38 38.38 L39.35 39.88 L38 41.03 L36.43 41.75 L34.75 42 L33.07 41.75 L31.5 41.03 L30.15 39.88 L29.12 38.38 L28.47 36.63 L28.25 34.75 L28.47 32.87 L29.12 31.13 L30.15 29.62 L31.5 28.47 L33.07 27.75 L34.75 27.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M17.68 29.5 L16.09 28.36 L14.26 27.77 L12.35 27.77 L10.52 28.36 L8.92 29.49 L7.7 31.08 L6.96 32.98 L6.75 35.02 L7.1 37.05 L7.98 38.88 L9.31 40.35 L10.98 41.35 L12.85 41.79 L14.76 41.63 L16.54 40.88 L18.05 39.61 L19.15 37.93 L19.75 35.98"/><path class="i" d="M14.18 35.7 L19.67 35.7"/><path class="i" d="M34.75 27.5 L36.43 27.75 L38 28.47 L39.35 29.62 L40.38 31.13 L41.03 32.87 L41.25 34.75 L41.03 36.63 L40.38 38.38 L39.35 39.88 L38 41.03 L36.43 41.75 L34.75 42 L33.07 41.75 L31.5 41.03 L30.15 39.88 L29.12 38.38 L28.47 36.63 L28.25 34.75 L28.47 32.87 L29.12 31.13 L30.15 29.62 L31.5 28.47 L33.07 27.75 L34.75 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#22B4D8" stroke="#22B4D8"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M17.68 29.5 L16.09 28.36 L14.26 27.77 L12.35 27.77 L10.52 28.36 L8.92 29.49 L7.7 31.08 L6.96 32.98 L6.75 35.02 L7.1 37.05 L7.98 38.88 L9.31 40.35 L10.98 41.35 L12.85 41.79 L14.76 41.63 L16.54 40.88 L18.05 39.61 L19.15 37.93 L19.75 35.98" fill="none" stroke="#22B4D8"/><path d="M14.18 35.7 L19.67 35.7" fill="none" stroke="#22B4D8"/><path d="M34.75 27.5 L36.43 27.75 L38 28.47 L39.35 29.62 L40.38 31.13 L41.03 32.87 L41.25 34.75 L41.03 36.63 L40.38 38.38 L39.35 39.88 L38 41.03 L36.43 41.75 L34.75 42 L33.07 41.75 L31.5 41.03 L30.15 39.88 L29.12 38.38 L28.47 36.63 L28.25 34.75 L28.47 32.87 L29.12 31.13 L30.15 29.62 L31.5 28.47 L33.07 27.75 L34.75 27.5" fill="none" stroke="#22B4D8"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "engine"}],
};

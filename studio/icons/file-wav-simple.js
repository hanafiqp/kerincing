// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-wav-simple",
  label: "File WAV simple",
  group: "File types",
  story: "Waves ripple",
  color: "#3F9BFF",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.45,
  simple: "file-wav",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L6.83 42 L9.6 31.7 L12.38 42 L15.01 27.5 M20 42 L24.7 27.5 L29.41 42 M21.73 37.42 L27.68 37.42 M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L6.83 42 L9.6 31.7 L12.38 42 L15.01 27.5"/><path class="i" d="M20 42 L24.7 27.5 L29.41 42"/><path class="i" d="M21.73 37.42 L27.68 37.42"/><path class="i" d="M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L6.83 42 L9.6 31.7 L12.38 42 L15.01 27.5" fill="none" stroke="#3F9BFF"/><path d="M20 42 L24.7 27.5 L29.41 42" fill="none" stroke="#3F9BFF"/><path d="M21.73 37.42 L27.68 37.42" fill="none" stroke="#3F9BFF"/><path d="M34.4 27.5 L39.1 42 L43.8 27.5" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "bow"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-py-simple",
  label: "File PY simple",
  group: "File types",
  story: "Slithers along",
  color: "#3F8CCB",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.5,
  simple: "file-py",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5 M6.75 27.5 L13.95 27.5 L14.97 27.56 L16.69 27.98 L18.14 28.76 L19.2 29.81 L19.75 31.05 L19.75 32.35 L19.2 33.58 L18.14 34.64 L16.69 35.41 L14.97 35.83 L6.75 35.89 M28.25 27.5 L34.75 35.13 L41.25 27.5 M34.75 34.75 L34.75 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M6.75 42 L6.75 27.5"/><path class="i" d="M6.75 27.5 L13.95 27.5 L14.97 27.56 L16.69 27.98 L18.14 28.76 L19.2 29.81 L19.75 31.05 L19.75 32.35 L19.2 33.58 L18.14 34.64 L16.69 35.41 L14.97 35.83 L6.75 35.89"/><path class="i" d="M28.25 27.5 L34.75 35.13 L41.25 27.5"/><path class="i" d="M34.75 34.75 L34.75 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#3F8CCB" stroke="#3F8CCB"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M6.75 42 L6.75 27.5" fill="none" stroke="#3F8CCB"/><path d="M6.75 27.5 L13.95 27.5 L14.97 27.56 L16.69 27.98 L18.14 28.76 L19.2 29.81 L19.75 31.05 L19.75 32.35 L19.2 33.58 L18.14 34.64 L16.69 35.41 L14.97 35.83 L6.75 35.89" fill="none" stroke="#3F8CCB"/><path d="M28.25 27.5 L34.75 35.13 L41.25 27.5" fill="none" stroke="#3F8CCB"/><path d="M34.75 34.75 L34.75 42" fill="none" stroke="#3F8CCB"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "sizzle"}],
};

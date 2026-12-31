// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-exe-simple",
  label: "File EXE simple",
  group: "File types",
  story: "Starts with a bang",
  color: "#4C8DFF",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.25,
  simple: "file-exe",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42 M4.2 34.75 L12.17 34.75 M19.3 27.5 L28.7 42 M28.7 27.5 L19.3 42 M43.8 27.5 L34.4 27.5 L34.4 42 L43.8 42 M34.4 34.75 L42.37 34.75"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42"/><path class="i" d="M4.2 34.75 L12.17 34.75"/><path class="i" d="M19.3 27.5 L28.7 42"/><path class="i" d="M28.7 27.5 L19.3 42"/><path class="i" d="M43.8 27.5 L34.4 27.5 L34.4 42 L43.8 42"/><path class="i" d="M34.4 34.75 L42.37 34.75"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#4C8DFF" stroke="#4C8DFF"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42" fill="none" stroke="#4C8DFF"/><path d="M4.2 34.75 L12.17 34.75" fill="none" stroke="#4C8DFF"/><path d="M19.3 27.5 L28.7 42" fill="none" stroke="#4C8DFF"/><path d="M28.7 27.5 L19.3 42" fill="none" stroke="#4C8DFF"/><path d="M43.8 27.5 L34.4 27.5 L34.4 42 L43.8 42" fill="none" stroke="#4C8DFF"/><path d="M34.4 34.75 L42.37 34.75" fill="none" stroke="#4C8DFF"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "boot"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-ppt-simple",
  label: "File PPT simple",
  group: "File types",
  story: "Next slide",
  color: "#FF7A3D",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.35000000000000003,
  simple: "file-ppt",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5 M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89 M19.3 42 L19.3 27.5 M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89 M34.4 27.5 L43.8 27.5 M39.1 27.5 L39.1 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 42 L4.2 27.5"/><path class="i" d="M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89"/><path class="i" d="M19.3 42 L19.3 27.5"/><path class="i" d="M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89"/><path class="i" d="M34.4 27.5 L43.8 27.5"/><path class="i" d="M39.1 27.5 L39.1 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#FF7A3D" stroke="#FF7A3D"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5" fill="none" stroke="#FF7A3D"/><path d="M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89" fill="none" stroke="#FF7A3D"/><path d="M19.3 42 L19.3 27.5" fill="none" stroke="#FF7A3D"/><path d="M19.3 27.5 L24.51 27.5 L25.24 27.56 L26.49 27.98 L27.54 28.76 L28.3 29.81 L28.7 31.05 L28.7 32.35 L28.3 33.58 L27.54 34.64 L26.49 35.41 L25.24 35.83 L19.3 35.89" fill="none" stroke="#FF7A3D"/><path d="M34.4 27.5 L43.8 27.5" fill="none" stroke="#FF7A3D"/><path d="M39.1 27.5 L39.1 42" fill="none" stroke="#FF7A3D"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "swoosh"}],
};

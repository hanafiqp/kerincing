// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-php-simple",
  label: "File PHP simple",
  group: "File types",
  story: "Types a line of PHP",
  color: "#7A82C9",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.25,
  simple: "file-php",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5 M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89 M19.3 27.5 L19.3 42 M28.7 27.5 L28.7 42 M19.3 34.75 L28.7 34.75 M34.4 42 L34.4 27.5 M34.4 27.5 L39.61 27.5 L40.34 27.56 L41.59 27.98 L42.64 28.76 L43.4 29.81 L43.8 31.05 L43.8 32.35 L43.4 33.58 L42.64 34.64 L41.59 35.41 L40.34 35.83 L34.4 35.89"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 42 L4.2 27.5"/><path class="i" d="M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89"/><path class="i" d="M19.3 27.5 L19.3 42"/><path class="i" d="M28.7 27.5 L28.7 42"/><path class="i" d="M19.3 34.75 L28.7 34.75"/><path class="i" d="M34.4 42 L34.4 27.5"/><path class="i" d="M34.4 27.5 L39.61 27.5 L40.34 27.56 L41.59 27.98 L42.64 28.76 L43.4 29.81 L43.8 31.05 L43.8 32.35 L43.4 33.58 L42.64 34.64 L41.59 35.41 L40.34 35.83 L34.4 35.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#7A82C9" stroke="#7A82C9"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5" fill="none" stroke="#7A82C9"/><path d="M4.2 27.5 L9.41 27.5 L10.14 27.56 L11.39 27.98 L12.44 28.76 L13.2 29.81 L13.6 31.05 L13.6 32.35 L13.2 33.58 L12.44 34.64 L11.39 35.41 L10.14 35.83 L4.2 35.89" fill="none" stroke="#7A82C9"/><path d="M19.3 27.5 L19.3 42" fill="none" stroke="#7A82C9"/><path d="M28.7 27.5 L28.7 42" fill="none" stroke="#7A82C9"/><path d="M19.3 34.75 L28.7 34.75" fill="none" stroke="#7A82C9"/><path d="M34.4 42 L34.4 27.5" fill="none" stroke="#7A82C9"/><path d="M34.4 27.5 L39.61 27.5 L40.34 27.56 L41.59 27.98 L42.64 28.76 L43.4 29.81 L43.8 31.05 L43.8 32.35 L43.4 33.58 L42.64 34.64 L41.59 35.41 L40.34 35.83 L34.4 35.89" fill="none" stroke="#7A82C9"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "typing"}],
};

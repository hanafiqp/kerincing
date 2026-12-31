// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-xml-simple",
  label: "File XML simple",
  group: "File types",
  story: "Tags inside tags",
  color: "#16A88A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.4,
  simple: "file-xml",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L13.6 42 M13.6 27.5 L4.2 42 M18.59 42 L18.59 27.5 L24 36.28 L29.4 27.5 L29.4 42 M34.4 27.5 L34.4 42 L43.8 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L13.6 42"/><path class="i" d="M13.6 27.5 L4.2 42"/><path class="i" d="M18.59 42 L18.59 27.5 L24 36.28 L29.4 27.5 L29.4 42"/><path class="i" d="M34.4 27.5 L34.4 42 L43.8 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#16A88A" stroke="#16A88A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L13.6 42" fill="none" stroke="#16A88A"/><path d="M13.6 27.5 L4.2 42" fill="none" stroke="#16A88A"/><path d="M18.59 42 L18.59 27.5 L24 36.28 L29.4 27.5 L29.4 42" fill="none" stroke="#16A88A"/><path d="M34.4 27.5 L34.4 42 L43.8 42" fill="none" stroke="#16A88A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "clink"}],
};

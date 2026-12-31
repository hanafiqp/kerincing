// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-md-simple",
  label: "File MD simple",
  group: "File types",
  story: "Marks it down",
  color: "#5D6B8A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.4,
  simple: "file-md",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M5.77 42 L5.77 27.5 L13.25 36.28 L20.72 27.5 L20.72 42 M29.22 27.5 L29.22 42 M29.22 27.5 L33.93 27.5 L35.19 27.61 L37.08 28.09 L38.79 28.93 L40.23 30.09 L41.32 31.5 L42 33.08 L42.22 34.75 L42 36.42 L41.32 38 L40.23 39.41 L38.79 40.57 L37.08 41.41 L35.19 41.89 L33.93 42 L29.22 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M5.77 42 L5.77 27.5 L13.25 36.28 L20.72 27.5 L20.72 42"/><path class="i" d="M29.22 27.5 L29.22 42"/><path class="i" d="M29.22 27.5 L33.93 27.5 L35.19 27.61 L37.08 28.09 L38.79 28.93 L40.23 30.09 L41.32 31.5 L42 33.08 L42.22 34.75 L42 36.42 L41.32 38 L40.23 39.41 L38.79 40.57 L37.08 41.41 L35.19 41.89 L33.93 42 L29.22 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#5D6B8A" stroke="#5D6B8A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M5.77 42 L5.77 27.5 L13.25 36.28 L20.72 27.5 L20.72 42" fill="none" stroke="#5D6B8A"/><path d="M29.22 27.5 L29.22 42" fill="none" stroke="#5D6B8A"/><path d="M29.22 27.5 L33.93 27.5 L35.19 27.61 L37.08 28.09 L38.79 28.93 L40.23 30.09 L41.32 31.5 L42 33.08 L42.22 34.75 L42 36.42 L41.32 38 L40.23 39.41 L38.79 40.57 L37.08 41.41 L35.19 41.89 L33.93 42 L29.22 42" fill="none" stroke="#5D6B8A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "rasp"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-mp3-simple",
  label: "File MP3 simple",
  group: "File types",
  story: "Hums a tune",
  color: "#FF5C8A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.35000000000000003,
  simple: "file-mp3",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5 L9.6 36.28 L15.01 27.5 L15.01 42 M20 42 L20 27.5 M20 27.5 L25.21 27.5 L25.95 27.56 L27.19 27.98 L28.24 28.76 L29 29.81 L29.41 31.05 L29.41 32.35 L29 33.58 L28.24 34.64 L27.19 35.41 L25.95 35.83 L20 35.89 M34.4 27.5 L43.8 27.5 L38.67 33.22 L43.8 35.89 L43.8 39.33 L40.81 42 L34.4 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 42 L4.2 27.5 L9.6 36.28 L15.01 27.5 L15.01 42"/><path class="i" d="M20 42 L20 27.5"/><path class="i" d="M20 27.5 L25.21 27.5 L25.95 27.56 L27.19 27.98 L28.24 28.76 L29 29.81 L29.41 31.05 L29.41 32.35 L29 33.58 L28.24 34.64 L27.19 35.41 L25.95 35.83 L20 35.89"/><path class="i" d="M34.4 27.5 L43.8 27.5 L38.67 33.22 L43.8 35.89 L43.8 39.33 L40.81 42 L34.4 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#FF5C8A" stroke="#FF5C8A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 42 L4.2 27.5 L9.6 36.28 L15.01 27.5 L15.01 42" fill="none" stroke="#FF5C8A"/><path d="M20 42 L20 27.5" fill="none" stroke="#FF5C8A"/><path d="M20 27.5 L25.21 27.5 L25.95 27.56 L27.19 27.98 L28.24 28.76 L29 29.81 L29.41 31.05 L29.41 32.35 L29 33.58 L28.24 34.64 L27.19 35.41 L25.95 35.83 L20 35.89" fill="none" stroke="#FF5C8A"/><path d="M34.4 27.5 L43.8 27.5 L38.67 33.22 L43.8 35.89 L43.8 39.33 L40.81 42 L34.4 42" fill="none" stroke="#FF5C8A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [2.4, 0], hold: 50, sfx: "music"}],
};

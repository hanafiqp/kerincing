// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-html-simple",
  label: "File HTML simple",
  group: "File types",
  story: "Opens a tag",
  color: "#F0653A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.5,
  simple: "file-html",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42 M10.4 27.5 L10.4 42 M4.2 34.75 L10.4 34.75 M15.02 27.5 L21.22 27.5 M18.12 27.5 L18.12 42 M25.85 42 L25.85 27.5 L29.41 36.28 L32.98 27.5 L32.98 42 M37.6 27.5 L37.6 42 L43.8 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M4.2 27.5 L4.2 42"/><path class="i" d="M10.4 27.5 L10.4 42"/><path class="i" d="M4.2 34.75 L10.4 34.75"/><path class="i" d="M15.02 27.5 L21.22 27.5"/><path class="i" d="M18.12 27.5 L18.12 42"/><path class="i" d="M25.85 42 L25.85 27.5 L29.41 36.28 L32.98 27.5 L32.98 42"/><path class="i" d="M37.6 27.5 L37.6 42 L43.8 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#F0653A" stroke="#F0653A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M4.2 27.5 L4.2 42" fill="none" stroke="#F0653A"/><path d="M10.4 27.5 L10.4 42" fill="none" stroke="#F0653A"/><path d="M4.2 34.75 L10.4 34.75" fill="none" stroke="#F0653A"/><path d="M15.02 27.5 L21.22 27.5" fill="none" stroke="#F0653A"/><path d="M18.12 27.5 L18.12 42" fill="none" stroke="#F0653A"/><path d="M25.85 42 L25.85 27.5 L29.41 36.28 L32.98 27.5 L32.98 42" fill="none" stroke="#F0653A"/><path d="M37.6 27.5 L37.6 42 L43.8 42" fill="none" stroke="#F0653A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "pop", part: "band", scale: 1.07, sfx: "typing"}],
};

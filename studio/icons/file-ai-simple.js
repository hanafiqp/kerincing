// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-ai-simple",
  label: "File AI simple",
  group: "File types",
  story: "Thinks it over",
  color: "#A855F7",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.4,
  simple: "file-ai",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.25 42 L19.75 27.5 L26.25 42 M15.63 37.42 L23.87 37.42 M34.75 27.5 L34.75 42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.25 42 L19.75 27.5 L26.25 42"/><path class="i" d="M15.63 37.42 L23.87 37.42"/><path class="i" d="M34.75 27.5 L34.75 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#A855F7" stroke="#A855F7"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.25 42 L19.75 27.5 L26.25 42" fill="none" stroke="#A855F7"/><path d="M15.63 37.42 L23.87 37.42" fill="none" stroke="#A855F7"/><path d="M34.75 27.5 L34.75 42" fill="none" stroke="#A855F7"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "slide", part: "band", by: [0, -2.4], hold: 50, sfx: "sent"}],
};

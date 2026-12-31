// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-env-simple",
  label: "File ENV simple",
  group: "File types",
  story: "Keeps a secret",
  color: "#4FA86A",
  accent: "#B9C7E2",
  body: "paper",
  size: 0.5,
  simple: "file-env",
  line: `<g data-part="page"><path class="s" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19"/><path d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42 M4.2 34.75 L12.17 34.75 M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5 M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z"/><path class="ko i" d="M28 4.5 V15 H38.5"/></g><g data-part="band"><path class="i" d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42"/><path class="i" d="M4.2 34.75 L12.17 34.75"/><path class="i" d="M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5"/><path class="i" d="M34.4 27.5 L39.1 42 L43.8 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M9.5 19 V9 A4.5 4.5 0 0 1 14 4.5 H28.5 L38.5 14.5 V19 Z" fill="#4FA86A" stroke="#4FA86A"/><path d="M28 4.5 V15 H38.5" fill="none" stroke="#fff"/></g><g data-part="band"><path d="M13.6 27.5 L4.2 27.5 L4.2 42 L13.6 42" fill="none" stroke="#4FA86A"/><path d="M4.2 34.75 L12.17 34.75" fill="none" stroke="#4FA86A"/><path d="M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5" fill="none" stroke="#4FA86A"/><path d="M34.4 27.5 L39.1 42 L43.8 27.5" fill="none" stroke="#4FA86A"/></g></g></svg>`,
  parts: {page: null, band: null},
  motion: [{verb: "press", part: "page", depth: 1.4, sfx: "none"}, {verb: "ring", part: "band", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "deny"}],
};

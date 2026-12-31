// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-plus-simple",
  label: "Duplicate simple",
  group: "Cursors & actions",
  story: "Slides out and back, then pops",
  color: "#3D7BFF",
  accent: "#A9C8FF",
  body: "paper",
  size: 0.8,
  simple: "copy-plus",
  line: `<g data-part="copy"><path class="s" d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z"/><g data-part="plus"><path d="M29 23.5v11 M23.5 29h11"/></g></g><g data-part="page"><path d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4"/></g>`,
  glyph: `<g data-part="copy"><path class="b" d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z"/><g data-part="plus"><path class="ko i" d="M29 23.5v11"/><path class="ko i" d="M23.5 29h11"/></g></g><g data-part="page"><path class="i" d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="copy"><path d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z" fill="#3D7BFF" stroke="#3D7BFF"/><g data-part="plus"><path d="M29 23.5v11" fill="none" stroke="#fff"/><path d="M23.5 29h11" fill="none" stroke="#fff"/></g></g><g data-part="page"><path d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4" fill="none" stroke="#3D7BFF"/></g></g></svg>`,
  parts: {copy: null, plus: "copy", page: null},
  motion: [{verb: "slide", part: "copy", by: [2, 2], hold: 60, material: "none", sfx: "add"}, {verb: "slide", part: "page", by: [-2, -2], hold: 60, sfx: "none"}, {verb: "pop", part: "plus", scale: 1.25, delay: 340, tone: "none", sfx: "none"}],
};

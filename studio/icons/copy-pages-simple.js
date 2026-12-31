// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-pages-simple",
  label: "Copy simple",
  group: "Editing & text",
  story: "Slides out and back",
  color: "#3D7BFF",
  accent: "#A9C8FF",
  simple: "copy-pages",
  line: `<g data-part="copy"><path class="s" d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z"/></g><g data-part="page"><path d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4"/></g>`,
  glyph: `<g data-part="copy"><path class="b" d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z"/></g><g data-part="page"><path class="i" d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="copy"><path d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z" fill="#3D7BFF" stroke="#3D7BFF"/></g><g data-part="page"><path d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4" fill="none" stroke="#3D7BFF"/></g></g></svg>`,
  parts: {copy: null, page: null},
  motion: [{verb: "slide", part: "copy", by: [2, 2], hold: 220, material: "none", sfx: "rustle"}, {verb: "slide", part: "page", by: [-2, -2], hold: 220, sfx: "none"}],
};

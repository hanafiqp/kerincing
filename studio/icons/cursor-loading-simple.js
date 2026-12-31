// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-loading-simple",
  label: "Cursor loading simple",
  group: "Cursors & actions",
  story: "The waiting ring turns beside the pointer",
  color: "#2F9BFF",
  accent: "#FF8A3D",
  body: "ui",
  size: 0.6,
  simple: "cursor-loading",
  line: `<g data-part="pointer"><path class="s" d="M5 5 L32.5 14.5 L20.5 20.5 L14.5 32.5 Z"/></g><g data-part="ring"><path d="M34.5 26.5 A8 8 0 1 1 26.5 34.5"/></g>`,
  glyph: `<g data-part="pointer"><path class="b" d="M5 5 L32.5 14.5 L20.5 20.5 L14.5 32.5 Z"/></g><g data-part="ring"><path class="i" d="M34.5 26.5 A8 8 0 1 1 26.5 34.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pointer"><path d="M5 5 L32.5 14.5 L20.5 20.5 L14.5 32.5 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g><g data-part="ring"><path d="M34.5 26.5 A8 8 0 1 1 26.5 34.5" fill="none" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {pointer: null, ring: null},
  motion: [{verb: "spin", part: "ring", pivot: [34.5, 34.5], turns: 2, duration: 900, sfx: "loop"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-arrow-simple",
  label: "Cursor simple",
  group: "Cursors & actions",
  story: "Pointer glides away and comes back",
  color: "#2F9BFF",
  body: "ui",
  size: 0.6,
  simple: "cursor-arrow",
  line: `<g data-part="pointer"><path class="s" d="M6.5 6.5 L42 19 L26.5 26.5 L19 42 Z"/></g>`,
  glyph: `<g data-part="pointer"><path class="b" d="M6.5 6.5 L42 19 L26.5 26.5 L19 42 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pointer"><path d="M6.5 6.5 L42 19 L26.5 26.5 L19 42 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {pointer: null},
  motion: [{verb: "slide", part: "pointer", by: [-4, -2], hold: 180, material: "whoosh", sfx: "glide"}],
};

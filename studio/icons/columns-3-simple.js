// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "columns-3-simple",
  label: "Columns 3 simple",
  group: "Layout",
  story: "Three columns rise in turn",
  color: "#2FC274",
  body: "ui",
  size: 0.9,
  simple: "columns-3",
  line: `<g data-part="c1"><path class="s" d="M7.5 6 H9.5 A3 3 0 0 1 12.5 9 V39 A3 3 0 0 1 9.5 42 H7.5 A3 3 0 0 1 4.5 39 V9 A3 3 0 0 1 7.5 6 Z"/></g><g data-part="c3"><path class="s" d="M38.5 6 H40.5 A3 3 0 0 1 43.5 9 V39 A3 3 0 0 1 40.5 42 H38.5 A3 3 0 0 1 35.5 39 V9 A3 3 0 0 1 38.5 6 Z"/></g><g data-part="c2"><path class="s" d="M23 6 H25 A3 3 0 0 1 28 9 V39 A3 3 0 0 1 25 42 H23 A3 3 0 0 1 20 39 V9 A3 3 0 0 1 23 6 Z"/></g>`,
  glyph: `<g data-part="c1"><path class="b" d="M7.5 6 H9.5 A3 3 0 0 1 12.5 9 V39 A3 3 0 0 1 9.5 42 H7.5 A3 3 0 0 1 4.5 39 V9 A3 3 0 0 1 7.5 6 Z"/></g><g data-part="c3"><path class="b" d="M38.5 6 H40.5 A3 3 0 0 1 43.5 9 V39 A3 3 0 0 1 40.5 42 H38.5 A3 3 0 0 1 35.5 39 V9 A3 3 0 0 1 38.5 6 Z"/></g><g data-part="c2"><path class="b" d="M23 6 H25 A3 3 0 0 1 28 9 V39 A3 3 0 0 1 25 42 H23 A3 3 0 0 1 20 39 V9 A3 3 0 0 1 23 6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="c1"><path d="M7.5 6 H9.5 A3 3 0 0 1 12.5 9 V39 A3 3 0 0 1 9.5 42 H7.5 A3 3 0 0 1 4.5 39 V9 A3 3 0 0 1 7.5 6 Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="c3"><path d="M38.5 6 H40.5 A3 3 0 0 1 43.5 9 V39 A3 3 0 0 1 40.5 42 H38.5 A3 3 0 0 1 35.5 39 V9 A3 3 0 0 1 38.5 6 Z" fill="#2FC274" stroke="#2FC274"/></g><g data-part="c2"><path d="M23 6 H25 A3 3 0 0 1 28 9 V39 A3 3 0 0 1 25 42 H23 A3 3 0 0 1 20 39 V9 A3 3 0 0 1 23 6 Z" fill="#2FC274" stroke="#2FC274"/></g></g></svg>`,
  parts: {c1: null, c3: null, c2: null},
  motion: [{verb: "slide", part: "c1", by: [0, -3], hold: 40, sfx: "rows", delay: 0}, {verb: "slide", part: "c2", by: [0, -3], hold: 40, sfx: "none", delay: 90}, {verb: "slide", part: "c3", by: [0, -3], hold: 40, sfx: "none", delay: 180}],
};

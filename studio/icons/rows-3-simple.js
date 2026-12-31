// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rows-3-simple",
  label: "Rows 3 simple",
  group: "Layout",
  story: "Three rows shift in turn",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "rows-3",
  line: `<g data-part="c3"><path class="s" d="M9 35.25 H39 A3 3 0 0 1 42 38.25 V39.75 A3 3 0 0 1 39 42.75 H9 A3 3 0 0 1 6 39.75 V38.25 A3 3 0 0 1 9 35.25 Z"/></g><g data-part="c2"><path class="s" d="M9 20.25 H39 A3 3 0 0 1 42 23.25 V24.75 A3 3 0 0 1 39 27.75 H9 A3 3 0 0 1 6 24.75 V23.25 A3 3 0 0 1 9 20.25 Z"/></g><g data-part="c1"><path class="s" d="M9 5.25 H39 A3 3 0 0 1 42 8.25 V9.75 A3 3 0 0 1 39 12.75 H9 A3 3 0 0 1 6 9.75 V8.25 A3 3 0 0 1 9 5.25 Z"/></g>`,
  glyph: `<g data-part="c3"><path class="b" d="M9 35.25 H39 A3 3 0 0 1 42 38.25 V39.75 A3 3 0 0 1 39 42.75 H9 A3 3 0 0 1 6 39.75 V38.25 A3 3 0 0 1 9 35.25 Z"/></g><g data-part="c2"><path class="b" d="M9 20.25 H39 A3 3 0 0 1 42 23.25 V24.75 A3 3 0 0 1 39 27.75 H9 A3 3 0 0 1 6 24.75 V23.25 A3 3 0 0 1 9 20.25 Z"/></g><g data-part="c1"><path class="b" d="M9 5.25 H39 A3 3 0 0 1 42 8.25 V9.75 A3 3 0 0 1 39 12.75 H9 A3 3 0 0 1 6 9.75 V8.25 A3 3 0 0 1 9 5.25 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="c3"><path d="M9 35.25 H39 A3 3 0 0 1 42 38.25 V39.75 A3 3 0 0 1 39 42.75 H9 A3 3 0 0 1 6 39.75 V38.25 A3 3 0 0 1 9 35.25 Z" fill="#16B8C4" stroke="#16B8C4"/></g><g data-part="c2"><path d="M9 20.25 H39 A3 3 0 0 1 42 23.25 V24.75 A3 3 0 0 1 39 27.75 H9 A3 3 0 0 1 6 24.75 V23.25 A3 3 0 0 1 9 20.25 Z" fill="#16B8C4" stroke="#16B8C4"/></g><g data-part="c1"><path d="M9 5.25 H39 A3 3 0 0 1 42 8.25 V9.75 A3 3 0 0 1 39 12.75 H9 A3 3 0 0 1 6 9.75 V8.25 A3 3 0 0 1 9 5.25 Z" fill="#16B8C4" stroke="#16B8C4"/></g></g></svg>`,
  parts: {c3: null, c2: null, c1: null},
  motion: [{verb: "slide", part: "c1", by: [2.2, 0], hold: 40, delay: 0, sfx: "rows"}, {verb: "slide", part: "c2", by: [2.2, 0], hold: 40, delay: 90, sfx: "none"}, {verb: "slide", part: "c3", by: [2.2, 0], hold: 40, delay: 180, sfx: "none"}],
};

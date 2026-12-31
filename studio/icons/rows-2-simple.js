// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rows-2-simple",
  label: "Rows 2 simple",
  group: "Layout",
  story: "Two rows shift in turn",
  color: "#FF8F4A",
  body: "ui",
  size: 0.9,
  simple: "rows-2",
  line: `<g data-part="c2"><path class="s" d="M10 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/></g><g data-part="c1"><path class="s" d="M10 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z"/></g>`,
  glyph: `<g data-part="c2"><path class="b" d="M10 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/></g><g data-part="c1"><path class="b" d="M10 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="c2"><path d="M10 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z" fill="#FF8F4A" stroke="#FF8F4A"/></g><g data-part="c1"><path d="M10 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z" fill="#FF8F4A" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {c2: null, c1: null},
  motion: [{verb: "slide", part: "c1", by: [3, 0], hold: 40, material: "drawer", delay: 0, sfx: "rows"}, {verb: "slide", part: "c2", by: [3, 0], hold: 40, sfx: "none", delay: 90}],
};

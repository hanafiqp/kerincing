// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "columns-2-simple",
  label: "Columns 2 simple",
  group: "Layout",
  story: "Two columns rise in turn",
  color: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "columns-2",
  line: `<g data-part="c1"><path class="s" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="c2"><path class="s" d="M31.5 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V10 A4 4 0 0 1 31.5 6 Z"/></g>`,
  glyph: `<g data-part="c1"><path class="b" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="c2"><path class="b" d="M31.5 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V10 A4 4 0 0 1 31.5 6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="c1"><path d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><g data-part="c2"><path d="M31.5 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V10 A4 4 0 0 1 31.5 6 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {c1: null, c2: null},
  motion: [{verb: "slide", part: "c1", by: [0, -3], hold: 40, sfx: "rows", delay: 0}, {verb: "slide", part: "c2", by: [0, -3], hold: 40, sfx: "none", delay: 90}],
};

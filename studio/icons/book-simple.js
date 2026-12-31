// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-simple",
  label: "Book simple",
  group: "Basic documents",
  story: "Cover lifts and falls shut",
  color: "#7C5CFF",
  body: "paper",
  size: 1.1,
  simple: "book",
  line: `<g data-part="cover"><path class="s" d="M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37"/><path d="M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37"/><path class="i" d="M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5" fill="none" stroke="#7C5CFF"/></g></g></svg>`,
  parts: {cover: null},
  motion: [{verb: "open", part: "cover", hinge: [9, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper"}],
};

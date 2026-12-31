// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-chart-simple",
  label: "Pie chart simple",
  group: "Payments",
  story: "A slice pops out, then slots back",
  color: "#FF9F1C",
  simple: "pie-chart",
  line: `<path class="s" d="M20.5 8.5 A17 17 0 1 0 39.5 27.5 H20.5 Z"/><g data-part="slice"><path class="s" d="M28 5.5 A15 15 0 0 1 43 20.5 H28 Z"/></g>`,
  glyph: `<path class="b" d="M20.5 8.5 A17 17 0 1 0 39.5 27.5 H20.5 Z"/><g data-part="slice"><path class="b" d="M28 5.5 A15 15 0 0 1 43 20.5 H28 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 8.5 A17 17 0 1 0 39.5 27.5 H20.5 Z" fill="#FF9F1C" stroke="#FF9F1C"/><g data-part="slice"><path d="M28 5.5 A15 15 0 0 1 43 20.5 H28 Z" fill="#FF9F1C" stroke="#FF9F1C"/></g></g></svg>`,
  parts: {slice: null},
  motion: [{verb: "slide", part: "slice", by: [1.5, -1.5], hold: 420, material: "switch"}],
};

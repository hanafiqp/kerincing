// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-to-top-simple",
  label: "Arrow to top simple",
  group: "Chevrons & corners",
  story: "Arrow flies up and bumps the bar",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-to-top",
  line: `<g data-part="bar"><path class="liq" d="M7.8 8.25 L40.2 8.25"/></g><g data-part="arrow"><path class="liq" d="M24 18.42 L24 42.2 M34.72 27.58 L24 18.42 L13.28 27.58"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M7.8 8.25 L40.2 8.25"/></g><g data-part="arrow"><path class="i o" d="M24 18.42 L24 42.2"/><path class="i o" d="M34.72 27.58 L24 18.42 L13.28 27.58"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M7.8 8.25 L40.2 8.25" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="arrow"><path d="M24 18.42 L24 42.2" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M34.72 27.58 L24 18.42 L13.28 27.58" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -3], hold: 160, material: "whoosh", sfx: "arrive"}, {verb: "slide", part: "bar", by: [0, -2], hold: 60, material: "switch", delay: 220, sfx: "none"}],
};

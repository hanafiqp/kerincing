// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-to-bottom-simple",
  label: "Arrow to bottom simple",
  group: "Chevrons & corners",
  story: "Arrow drops and thumps the bar",
  color: "#FF8A3D",
  body: "ui",
  size: 1.2,
  simple: "arrow-to-bottom",
  line: `<g data-part="bar"><path class="liq" d="M7.8 39.75 L40.2 39.75"/></g><g data-part="arrow"><path class="liq" d="M24 29.58 L24 5.8 M13.28 20.42 L24 29.58 L34.72 20.42"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M7.8 39.75 L40.2 39.75"/></g><g data-part="arrow"><path class="i o" d="M24 29.58 L24 5.8"/><path class="i o" d="M13.28 20.42 L24 29.58 L34.72 20.42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M7.8 39.75 L40.2 39.75" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="arrow"><path d="M24 29.58 L24 5.8" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M13.28 20.42 L24 29.58 L34.72 20.42" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3], hold: 160, material: "whoosh", sfx: "arrive"}, {verb: "slide", part: "bar", by: [0, 1.6], hold: 60, material: "switch", delay: 220, sfx: "none"}],
};

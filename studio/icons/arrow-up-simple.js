// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-simple",
  label: "Arrow up simple",
  group: "Arrows & navigation",
  story: "Arrow zips up and springs back",
  color: "#3CCB6C",
  simple: "arrow-up",
  line: `<g data-part="arrow"><path class="liq" d="M24 8.49 L24 41.2 M34.6 17.79 L24 8.49 L13.4 17.79"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 8.49 L24 41.2"/><path class="i o" d="M34.6 17.79 L24 8.49 L13.4 17.79"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 8.49 L24 41.2" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M34.6 17.79 L24 8.49 L13.4 17.79" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "rise", part: "arrow", by: [0, -4], hold: 200, material: "whoosh"}],
};

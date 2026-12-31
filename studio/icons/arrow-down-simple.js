// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-simple",
  label: "Arrow down simple",
  group: "Arrows & navigation",
  story: "Arrow drops down and bounces back",
  color: "#FF8A3D",
  simple: "arrow-down",
  line: `<g data-part="arrow"><path class="liq" d="M24 39.51 L24 6.8 M13.4 30.21 L24 39.51 L34.6 30.21"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 39.51 L24 6.8"/><path class="i o" d="M13.4 30.21 L24 39.51 L34.6 30.21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 39.51 L24 6.8" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M13.4 30.21 L24 39.51 L34.6 30.21" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "fall", part: "arrow", by: [0, 3.5], hold: 200, material: "whoosh"}],
};

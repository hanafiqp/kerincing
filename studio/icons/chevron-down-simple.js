// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-down-simple",
  label: "Chevron down simple",
  group: "Chevrons & corners",
  story: "Chevron dips down and springs back",
  color: "#FF8A3D",
  body: "ui",
  size: 1.1,
  simple: "chevron-down",
  line: `<g data-part="chevron"><path class="liq" d="M9.95 16.29 L24 29.4 L38.05 16.29"/></g>`,
  glyph: `<g data-part="chevron"><path class="i o" d="M9.95 16.29 L24 29.4 L38.05 16.29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chevron"><path d="M9.95 16.29 L24 29.4 L38.05 16.29" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {chevron: null},
  motion: [{verb: "slide", sfx: "stepdown", part: "chevron", by: [0, 4], hold: 200, material: "switch"}],
};

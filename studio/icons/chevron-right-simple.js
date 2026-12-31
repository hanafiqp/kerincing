// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-right-simple",
  label: "Chevron right simple",
  group: "Chevrons & corners",
  story: "Chevron nudges right and springs back",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "chevron-right",
  line: `<g data-part="chevron"><path class="liq" d="M16.29 38.05 L29.4 24 L16.29 9.95"/></g>`,
  glyph: `<g data-part="chevron"><path class="i o" d="M16.29 38.05 L29.4 24 L16.29 9.95"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chevron"><path d="M16.29 38.05 L29.4 24 L16.29 9.95" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {chevron: null},
  motion: [{verb: "slide", sfx: "step", part: "chevron", by: [4, 0], hold: 200, material: "switch"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-left-simple",
  label: "Chevron left simple",
  group: "Chevrons & corners",
  story: "Chevron nudges left and springs back",
  color: "#FFC21F",
  body: "ui",
  size: 0.9,
  simple: "chevron-left",
  line: `<g data-part="chevron"><path class="liq" d="M31.71 9.95 L18.6 24 L31.71 38.05"/></g>`,
  glyph: `<g data-part="chevron"><path class="i o" d="M31.71 9.95 L18.6 24 L31.71 38.05"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chevron"><path d="M31.71 9.95 L18.6 24 L31.71 38.05" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {chevron: null},
  motion: [{verb: "slide", sfx: "step", part: "chevron", by: [-4, 0], hold: 200, material: "switch"}],
};

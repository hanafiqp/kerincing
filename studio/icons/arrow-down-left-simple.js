// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-left-simple",
  label: "Arrow down left simple",
  group: "Chevrons & corners",
  story: "Arrow dives to the corner and back",
  color: "#F06595",
  body: "ui",
  size: 2,
  simple: "arrow-down-left",
  line: `<g data-part="arrow"><path class="liq" d="M39 9 L8.5 39.5 M31 39.5 H8.5 V17"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M39 9 L8.5 39.5"/><path class="i o" d="M31 39.5 H8.5 V17"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M39 9 L8.5 39.5" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M31 39.5 H8.5 V17" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "fall", part: "arrow", by: [-3, 3], hold: 200, material: "whoosh"}],
};

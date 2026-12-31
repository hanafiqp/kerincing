// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-up-simple",
  label: "Chevron up simple",
  group: "Chevrons & corners",
  story: "Chevron hops up and springs back",
  color: "#3CCB6C",
  body: "ui",
  size: 0.7,
  simple: "chevron-up",
  line: `<g data-part="chevron"><path class="liq" d="M38.05 31.71 L24 18.6 L9.95 31.71"/></g>`,
  glyph: `<g data-part="chevron"><path class="i o" d="M38.05 31.71 L24 18.6 L9.95 31.71"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="chevron"><path d="M38.05 31.71 L24 18.6 L9.95 31.71" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {chevron: null},
  motion: [{verb: "slide", sfx: "stepup", part: "chevron", by: [0, -4], hold: 200, material: "switch"}],
};

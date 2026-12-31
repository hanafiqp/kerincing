// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-thin-simple",
  label: "Arrow down thin simple",
  group: "Arrow ways",
  story: "Glides down on a long tail",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrow-down-thin",
  line: `<g data-part="arrow"><path class="liq" d="M24 4 L24 43 M13.4 33 L24 43.6 L34.6 33"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 4 L24 43"/><path class="i o" d="M13.4 33 L24 43.6 L34.6 33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 4 L24 43" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M13.4 33 L24 43.6 L34.6 33" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 4], hold: 120, sfx: "fall"}],
};

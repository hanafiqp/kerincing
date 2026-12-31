// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-left-down-simple",
  label: "Corner left down simple",
  group: "Basic arrows",
  story: "Turns the corner and heads down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "corner-left-down",
  line: `<g data-part="arrow"><path class="liq" d="M43 11 L23 11 Q18 11 18 16 L18 41.4 M5.52 28.92 L18 41.4 L30.48 28.92"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M43 11 L23 11 Q18 11 18 16 L18 41.4"/><path class="i o" d="M5.52 28.92 L18 41.4 L30.48 28.92"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M43 11 L23 11 Q18 11 18 16 L18 41.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M5.52 28.92 L18 41.4 L30.48 28.92" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.4], hold: 130, sfx: "bend"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-left-up-simple",
  label: "Corner left up simple",
  group: "Basic arrows",
  story: "Turns the corner and heads up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "corner-left-up",
  line: `<g data-part="arrow"><path class="liq" d="M43 37 L23 37 Q18 37 18 32 L18 6.6 M30.48 19.08 L18 6.6 L5.52 19.08"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M43 37 L23 37 Q18 37 18 32 L18 6.6"/><path class="i o" d="M30.48 19.08 L18 6.6 L5.52 19.08"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M43 37 L23 37 Q18 37 18 32 L18 6.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M30.48 19.08 L18 6.6 L5.52 19.08" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -3.4], hold: 130, sfx: "bend"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-down-left-simple",
  label: "Corner down left simple",
  group: "Basic arrows",
  story: "Turns the corner and heads left",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "corner-down-left",
  line: `<g data-part="arrow"><path class="liq" d="M37 5 L37 25 Q37 30 32 30 L6.6 30 M19.08 17.52 L6.6 30 L19.08 42.48"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M37 5 L37 25 Q37 30 32 30 L6.6 30"/><path class="i o" d="M19.08 17.52 L6.6 30 L19.08 42.48"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M37 5 L37 25 Q37 30 32 30 L6.6 30" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M19.08 17.52 L6.6 30 L19.08 42.48" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-3.4, 0], hold: 130, sfx: "bend"}],
};

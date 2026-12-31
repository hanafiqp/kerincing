// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-up-right-simple",
  label: "Corner up right simple",
  group: "Basic arrows",
  story: "Turns the corner and heads right",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "corner-up-right",
  line: `<g data-part="arrow"><path class="liq" d="M11 43 L11 23 Q11 18 16 18 L41.4 18 M28.92 30.48 L41.4 18 L28.92 5.52"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M11 43 L11 23 Q11 18 16 18 L41.4 18"/><path class="i o" d="M28.92 30.48 L41.4 18 L28.92 5.52"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M11 43 L11 23 Q11 18 16 18 L41.4 18" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M28.92 30.48 L41.4 18 L28.92 5.52" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3.4, 0], hold: 130, sfx: "bend"}],
};

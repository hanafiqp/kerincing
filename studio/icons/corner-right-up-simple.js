// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-right-up-simple",
  label: "Corner right up simple",
  group: "Basic arrows",
  story: "Turns the corner and heads up",
  color: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "corner-right-up",
  line: `<g data-part="arrow"><path class="liq" d="M5 37 L25 37 Q30 37 30 32 L30 6.6 M42.48 19.08 L30 6.6 L17.52 19.08"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M5 37 L25 37 Q30 37 30 32 L30 6.6"/><path class="i o" d="M42.48 19.08 L30 6.6 L17.52 19.08"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M5 37 L25 37 Q30 37 30 32 L30 6.6" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><path d="M42.48 19.08 L30 6.6 L17.52 19.08" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -3.4], hold: 130, sfx: "bend"}],
};

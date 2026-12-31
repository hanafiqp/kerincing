// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-right-down-simple",
  label: "Corner right down simple",
  group: "Basic arrows",
  story: "Turns the corner and heads down",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "corner-right-down",
  line: `<g data-part="arrow"><path class="liq" d="M5 11 L25 11 Q30 11 30 16 L30 41.4 M17.52 28.92 L30 41.4 L42.48 28.92"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M5 11 L25 11 Q30 11 30 16 L30 41.4"/><path class="i o" d="M17.52 28.92 L30 41.4 L42.48 28.92"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M5 11 L25 11 Q30 11 30 16 L30 41.4" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M17.52 28.92 L30 41.4 L42.48 28.92" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.4], hold: 130, sfx: "bend"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-from-axis-vertical-simple",
  label: "Arrows from axis vertical simple",
  group: "Arrow ways",
  story: "Pushed apart from the line",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "arrows-from-axis-vertical",
  line: `<g data-part="axis"><path class="liq" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="liq" d="M24 18.6 L24 4.2 M32.06 12.26 L24 4.2 L15.94 12.26"/></g><g data-part="b"><path class="liq" d="M24 29.4 L24 43.8 M15.94 35.74 L24 43.8 L32.06 35.74"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="i o" d="M24 18.6 L24 4.2"/><path class="i o" d="M32.06 12.26 L24 4.2 L15.94 12.26"/></g><g data-part="b"><path class="i o" d="M24 29.4 L24 43.8"/><path class="i o" d="M15.94 35.74 L24 43.8 L32.06 35.74"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M43.7 24 L4.3 24" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="a"><path d="M24 18.6 L24 4.2" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M32.06 12.26 L24 4.2 L15.94 12.26" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="b"><path d="M24 29.4 L24 43.8" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M15.94 35.74 L24 43.8 L32.06 35.74" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, -2], hold: 100, sfx: "grow"}, {verb: "slide", part: "b", by: [0, 2], hold: 100, sfx: "none"}],
};

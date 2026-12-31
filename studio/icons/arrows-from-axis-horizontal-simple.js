// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-from-axis-horizontal-simple",
  label: "Arrows from axis horizontal simple",
  group: "Arrow ways",
  story: "Two arrows leave the line",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "arrows-from-axis-horizontal",
  line: `<g data-part="axis"><path class="liq" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="liq" d="M18.6 24 L4.2 24 M12.26 15.94 L4.2 24 L12.26 32.06"/></g><g data-part="b"><path class="liq" d="M29.4 24 L43.8 24 M35.74 32.06 L43.8 24 L35.74 15.94"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="i o" d="M18.6 24 L4.2 24"/><path class="i o" d="M12.26 15.94 L4.2 24 L12.26 32.06"/></g><g data-part="b"><path class="i o" d="M29.4 24 L43.8 24"/><path class="i o" d="M35.74 32.06 L43.8 24 L35.74 15.94"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M24 4.3 L24 43.7" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="a"><path d="M18.6 24 L4.2 24" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M12.26 15.94 L4.2 24 L12.26 32.06" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="b"><path d="M29.4 24 L43.8 24" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M35.74 32.06 L43.8 24 L35.74 15.94" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [-2, 0], hold: 100, sfx: "grow"}, {verb: "slide", part: "b", by: [2, 0], hold: 100, sfx: "none"}],
};

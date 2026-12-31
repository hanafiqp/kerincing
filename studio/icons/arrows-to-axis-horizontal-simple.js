// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-to-axis-horizontal-simple",
  label: "Arrows to axis horizontal simple",
  group: "Arrow ways",
  story: "Two arrows close in on the line",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "arrows-to-axis-horizontal",
  line: `<g data-part="axis"><path class="liq" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="liq" d="M2.6 24 L16.4 24 M8.34 32.06 L16.4 24 L8.34 15.94"/></g><g data-part="b"><path class="liq" d="M45.4 24 L31.6 24 M39.66 15.94 L31.6 24 L39.66 32.06"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="i o" d="M2.6 24 L16.4 24"/><path class="i o" d="M8.34 32.06 L16.4 24 L8.34 15.94"/></g><g data-part="b"><path class="i o" d="M45.4 24 L31.6 24"/><path class="i o" d="M39.66 15.94 L31.6 24 L39.66 32.06"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M24 4.3 L24 43.7" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="a"><path d="M2.6 24 L16.4 24" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M8.34 32.06 L16.4 24 L8.34 15.94" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="b"><path d="M45.4 24 L31.6 24" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M39.66 15.94 L31.6 24 L39.66 32.06" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [2, 0], hold: 100, sfx: "shrink"}, {verb: "slide", part: "b", by: [-2, 0], hold: 100, sfx: "none"}],
};

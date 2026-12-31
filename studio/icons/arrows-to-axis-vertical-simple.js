// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-to-axis-vertical-simple",
  label: "Arrows to axis vertical simple",
  group: "Arrow ways",
  story: "Pressed flat from both sides",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "arrows-to-axis-vertical",
  line: `<g data-part="axis"><path class="liq" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="liq" d="M24 2.6 L24 16.4 M15.94 8.34 L24 16.4 L32.06 8.34"/></g><g data-part="b"><path class="liq" d="M24 45.4 L24 31.6 M32.06 39.66 L24 31.6 L15.94 39.66"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="i o" d="M24 2.6 L24 16.4"/><path class="i o" d="M15.94 8.34 L24 16.4 L32.06 8.34"/></g><g data-part="b"><path class="i o" d="M24 45.4 L24 31.6"/><path class="i o" d="M32.06 39.66 L24 31.6 L15.94 39.66"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M43.7 24 L4.3 24" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="a"><path d="M24 2.6 L24 16.4" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M15.94 8.34 L24 16.4 L32.06 8.34" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="b"><path d="M24 45.4 L24 31.6" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M32.06 39.66 L24 31.6 L15.94 39.66" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, 2], hold: 100, sfx: "shrink"}, {verb: "slide", part: "b", by: [0, -2], hold: 100, sfx: "none"}],
};

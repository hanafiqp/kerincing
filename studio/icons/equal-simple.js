// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "equal-simple",
  label: "Equal simple",
  group: "Basics",
  story: "The bars line up",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "equal",
  line: `<g data-part="top"><path class="liq" d="M6.5 16.2 H41.5"/></g><g data-part="low"><path class="liq" d="M6.5 31.8 H41.5"/></g>`,
  glyph: `<g data-part="top"><path class="i o" d="M6.5 16.2 H41.5"/></g><g data-part="low"><path class="i o" d="M6.5 31.8 H41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M6.5 16.2 H41.5" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g><g data-part="low"><path d="M6.5 31.8 H41.5" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></svg>`,
  parts: {top: null, low: null},
  motion: [{verb: "slide", part: "top", by: [-5, 0], hold: 60, sfx: "same"}, {verb: "slide", part: "low", by: [5, 0], hold: 60, material: "switch", sfx: "none"}],
};

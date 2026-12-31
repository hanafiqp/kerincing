// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-right-double-simple",
  label: "Arrow right double simple",
  group: "Arrow ways",
  story: "Two heads push right",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-right-double",
  line: `<g data-part="arrow"><path class="liq" d="M4 24 L41 24 M29 10 L42.6 24 L29 38 M16 10 L28.21 22.57 Q29.6 24 28.21 25.43 L16 38"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M4 24 L41 24"/><path class="i o" d="M29 10 L42.6 24 L29 38"/><path class="i o" d="M16 10 L28.21 22.57 Q29.6 24 28.21 25.43 L16 38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M4 24 L41 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M29 10 L42.6 24 L29 38" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M16 10 L28.21 22.57 Q29.6 24 28.21 25.43 L16 38" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3.6, 0], hold: 120, sfx: "leap", beats: 2}],
};

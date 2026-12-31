// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trending-down-simple",
  label: "Trending down simple",
  group: "Chevrons & corners",
  story: "Line slides down to the right",
  color: "#FF5F57",
  body: "ui",
  size: 1.3,
  simple: "trending-down",
  line: `<g data-part="line"><path class="liq" d="M5 13 L18 26 L26.5 18 L42.5 34.5 M31 35 H43 V23"/></g>`,
  glyph: `<g data-part="line"><path class="i o" d="M5 13 L18 26 L26.5 18 L42.5 34.5"/><path class="i o" d="M31 35 H43 V23"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="line"><path d="M5 13 L18 26 L26.5 18 L42.5 34.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M31 35 H43 V23" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {line: null},
  motion: [{verb: "slide", part: "line", by: [2, 2], hold: 260, material: "whoosh", sfx: "fall"}],
};

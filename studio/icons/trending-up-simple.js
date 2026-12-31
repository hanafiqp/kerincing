// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trending-up-simple",
  label: "Trending up simple",
  group: "Chevrons & corners",
  story: "Slides out and back",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "trending-up",
  line: `<g data-part="line"><path class="liq" d="M5 35 L18 22 L26.5 30 L42.5 13.5 M31 13 H43 V25"/></g>`,
  glyph: `<g data-part="line"><path class="i o" d="M5 35 L18 22 L26.5 30 L42.5 13.5"/><path class="i o" d="M31 13 H43 V25"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="line"><path d="M5 35 L18 22 L26.5 30 L42.5 13.5" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M31 13 H43 V25" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {line: null},
  motion: [{verb: "slide", part: "line", by: [2, -2], hold: 260, material: "whoosh", sfx: "rise"}],
};

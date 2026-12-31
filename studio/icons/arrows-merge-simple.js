// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-merge-simple",
  label: "Arrows merge simple",
  group: "Basic arrows",
  story: "Two paths join into one",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "arrows-merge",
  line: `<g data-part="arrow"><path class="liq" d="M24 30 L24 5.6 M36.48 18.08 L24 5.6 L11.52 18.08"/></g><g data-part="left"><path class="liq" d="M24 27 L9 42"/></g><g data-part="right"><path class="liq" d="M24 27 L39 42"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 30 L24 5.6"/><path class="i o" d="M36.48 18.08 L24 5.6 L11.52 18.08"/></g><g data-part="left"><path class="i o" d="M24 27 L9 42"/></g><g data-part="right"><path class="i o" d="M24 27 L39 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 30 L24 5.6" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M36.48 18.08 L24 5.6 L11.52 18.08" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="left"><path d="M24 27 L9 42" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="right"><path d="M24 27 L39 42" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null, left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [1.6, -1.6], hold: 60, material: "zip", sfx: "merge"}, {verb: "slide", part: "right", by: [-1.6, -1.6], hold: 60, sfx: "none"}, {verb: "slide", part: "arrow", by: [0, -3], hold: 90, delay: 130, sfx: "none"}],
};

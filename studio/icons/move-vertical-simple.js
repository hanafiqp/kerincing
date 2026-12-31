// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "move-vertical-simple",
  label: "Move vertical simple",
  group: "Basic arrows",
  story: "Slides one way, then the other",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "move-vertical",
  line: `<g data-part="arrow"><path class="liq" d="M24 4.6 L24 43.4 M12.96 15.64 L24 4.6 L35.04 15.64 M12.96 32.36 L22.59 41.99 Q24 43.4 25.41 41.99 L35.04 32.36"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 4.6 L24 43.4"/><path class="i o" d="M12.96 15.64 L24 4.6 L35.04 15.64"/><path class="i o" d="M12.96 32.36 L22.59 41.99 Q24 43.4 25.41 41.99 L35.04 32.36"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 4.6 L24 43.4" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M12.96 15.64 L24 4.6 L35.04 15.64" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M12.96 32.36 L22.59 41.99 Q24 43.4 25.41 41.99 L35.04 32.36" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.4], hold: 40, sfx: "nudge"}, {verb: "slide", part: "arrow", by: [0, -3.4], hold: 40, delay: 320, sfx: "none"}],
};

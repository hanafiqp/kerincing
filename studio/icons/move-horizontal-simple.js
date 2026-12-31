// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "move-horizontal-simple",
  label: "Move horizontal simple",
  group: "Basic arrows",
  story: "Slides one way, then the other",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "move-horizontal",
  line: `<g data-part="arrow"><path class="liq" d="M4.6 24 L43.4 24 M15.64 35.04 L4.6 24 L15.64 12.96 M32.36 35.04 L41.99 25.41 Q43.4 24 41.99 22.59 L32.36 12.96"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M4.6 24 L43.4 24"/><path class="i o" d="M15.64 35.04 L4.6 24 L15.64 12.96"/><path class="i o" d="M32.36 35.04 L41.99 25.41 Q43.4 24 41.99 22.59 L32.36 12.96"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M4.6 24 L43.4 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M15.64 35.04 L4.6 24 L15.64 12.96" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M32.36 35.04 L41.99 25.41 Q43.4 24 41.99 22.59 L32.36 12.96" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3.4, 0], hold: 40, sfx: "nudge"}, {verb: "slide", part: "arrow", by: [-3.4, 0], hold: 40, delay: 320, sfx: "none"}],
};

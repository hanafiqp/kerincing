// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "move-diagonal-2-simple",
  label: "Move diagonal 2 simple",
  group: "Basic arrows",
  story: "Slides one way, then the other",
  color: "#8B5CF6",
  body: "ui",
  size: 0.8,
  simple: "move-diagonal-2",
  line: `<g data-part="arrow"><path class="liq" d="M7.63 7.63 L40.37 40.37 M7.63 23.24 L7.63 7.63 L23.24 7.63 M24.76 40.37 L38.37 40.37 Q40.37 40.37 40.37 38.37 L40.37 24.76"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M7.63 7.63 L40.37 40.37"/><path class="i o" d="M7.63 23.24 L7.63 7.63 L23.24 7.63"/><path class="i o" d="M24.76 40.37 L38.37 40.37 Q40.37 40.37 40.37 38.37 L40.37 24.76"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M7.63 7.63 L40.37 40.37" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M7.63 23.24 L7.63 7.63 L23.24 7.63" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M24.76 40.37 L38.37 40.37 Q40.37 40.37 40.37 38.37 L40.37 24.76" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [2.4, 2.4], hold: 40, sfx: "nudge"}, {verb: "slide", part: "arrow", by: [-2.4, -2.4], hold: 40, delay: 320, sfx: "none"}],
};

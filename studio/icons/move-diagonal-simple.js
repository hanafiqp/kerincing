// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "move-diagonal-simple",
  label: "Move diagonal simple",
  group: "Basic arrows",
  story: "Slides one way, then the other",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "move-diagonal",
  line: `<g data-part="arrow"><path class="liq" d="M40.37 7.63 L7.63 40.37 M24.76 7.63 L40.37 7.63 L40.37 23.24 M7.63 24.76 L7.63 38.37 Q7.63 40.37 9.63 40.37 L23.24 40.37"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M40.37 7.63 L7.63 40.37"/><path class="i o" d="M24.76 7.63 L40.37 7.63 L40.37 23.24"/><path class="i o" d="M7.63 24.76 L7.63 38.37 Q7.63 40.37 9.63 40.37 L23.24 40.37"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M40.37 7.63 L7.63 40.37" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M24.76 7.63 L40.37 7.63 L40.37 23.24" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M7.63 24.76 L7.63 38.37 Q7.63 40.37 9.63 40.37 L23.24 40.37" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-2.4, 2.4], hold: 40, sfx: "nudge"}, {verb: "slide", part: "arrow", by: [2.4, -2.4], hold: 40, delay: 320, sfx: "none"}],
};

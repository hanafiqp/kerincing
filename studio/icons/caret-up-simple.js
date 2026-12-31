// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "caret-up-simple",
  label: "Caret up simple",
  group: "Basic arrows",
  story: "Caret taps up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "caret-up",
  line: `<g data-part="caret"><path class="s" d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z"/></g>`,
  glyph: `<g data-part="caret"><path class="b" d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="caret"><path d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g></g></svg>`,
  parts: {caret: null},
  motion: [{verb: "slide", part: "caret", by: [0, -3.4], hold: 50, sfx: "stepup"}],
};

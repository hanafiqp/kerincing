// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "caret-down-simple",
  label: "Caret down simple",
  group: "Basic arrows",
  story: "Caret taps down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "caret-down",
  line: `<g data-part="caret"><path class="s" d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z"/></g>`,
  glyph: `<g data-part="caret"><path class="b" d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="caret"><path d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {caret: null},
  motion: [{verb: "slide", part: "caret", by: [0, 3.4], hold: 50, sfx: "stepdown"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "caret-left-simple",
  label: "Caret left simple",
  group: "Basic arrows",
  story: "Caret taps left",
  color: "#FFC21F",
  body: "ui",
  size: 0.8,
  simple: "caret-left",
  line: `<g data-part="caret"><path class="s" d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z"/></g>`,
  glyph: `<g data-part="caret"><path class="b" d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="caret"><path d="M12.07 26.9 Q8 24 12.07 21.1 L33.12 6.08 Q38 2.6 38 8.6 L38 39.4 Q38 45.4 33.12 41.92 Z" fill="#FFC21F" stroke="#FFC21F"/></g></g></svg>`,
  parts: {caret: null},
  motion: [{verb: "slide", part: "caret", by: [-3.4, 0], hold: 50, sfx: "step"}],
};

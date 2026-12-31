// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "caret-right-simple",
  label: "Caret right simple",
  group: "Basic arrows",
  story: "Caret taps right",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "caret-right",
  line: `<g data-part="caret"><path class="s" d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z"/></g>`,
  glyph: `<g data-part="caret"><path class="b" d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="caret"><path d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {caret: null},
  motion: [{verb: "slide", part: "caret", by: [3.4, 0], hold: 50, sfx: "step"}],
};

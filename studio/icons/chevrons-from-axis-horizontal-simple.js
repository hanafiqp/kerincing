// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-from-axis-horizontal-simple",
  label: "Chevrons from axis horizontal simple",
  group: "Arrow ways",
  story: "Two chevrons leave the line",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "chevrons-from-axis-horizontal",
  line: `<g data-part="axis"><path class="liq" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="liq" d="M14.6 14 L6.8 22.12 Q5 24 6.8 25.88 L14.6 34"/></g><g data-part="b"><path class="liq" d="M33.4 34 L41.2 25.88 Q43 24 41.2 22.12 L33.4 14"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="i o" d="M14.6 14 L6.8 22.12 Q5 24 6.8 25.88 L14.6 34"/></g><g data-part="b"><path class="i o" d="M33.4 34 L41.2 25.88 Q43 24 41.2 22.12 L33.4 14"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M24 4.3 L24 43.7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="a"><path d="M14.6 14 L6.8 22.12 Q5 24 6.8 25.88 L14.6 34" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="b"><path d="M33.4 34 L41.2 25.88 Q43 24 41.2 22.12 L33.4 14" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [-2, 0], hold: 100, sfx: "grow"}, {verb: "slide", part: "b", by: [2, 0], hold: 100, sfx: "none"}],
};

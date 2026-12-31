// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "brackets-simple",
  label: "Brackets simple",
  group: "Basics",
  story: "Brackets spread open",
  color: "#3F9BFF",
  body: "ui",
  size: 0.7,
  simple: "brackets",
  line: `<g data-part="left"><path class="liq" d="M19 6.8 L11.2 6.8 Q8.6 6.8 8.6 9.4 L8.6 38.6 Q8.6 41.2 11.2 41.2 L19 41.2"/></g><g data-part="right"><path class="liq" d="M29 6.8 L36.8 6.8 Q39.4 6.8 39.4 9.4 L39.4 38.6 Q39.4 41.2 36.8 41.2 L29 41.2"/></g>`,
  glyph: `<g data-part="left"><path class="i o" d="M19 6.8 L11.2 6.8 Q8.6 6.8 8.6 9.4 L8.6 38.6 Q8.6 41.2 11.2 41.2 L19 41.2"/></g><g data-part="right"><path class="i o" d="M29 6.8 L36.8 6.8 Q39.4 6.8 39.4 9.4 L39.4 38.6 Q39.4 41.2 36.8 41.2 L29 41.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M19 6.8 L11.2 6.8 Q8.6 6.8 8.6 9.4 L8.6 38.6 Q8.6 41.2 11.2 41.2 L19 41.2" fill="none" stroke="#3F9BFF" stroke-width="4.8"/></g><g data-part="right"><path d="M29 6.8 L36.8 6.8 Q39.4 6.8 39.4 9.4 L39.4 38.6 Q39.4 41.2 36.8 41.2 L29 41.2" fill="none" stroke="#3F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [-3, 0], hold: 90, sfx: "pair"}, {verb: "slide", part: "right", by: [3, 0], hold: 90, sfx: "none"}],
};

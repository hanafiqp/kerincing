// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-right-simple",
  label: "Arrows right simple",
  group: "Arrow ways",
  story: "Two arrows race right",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrows-right",
  line: `<g data-part="a"><path class="liq" d="M4 13 L41.4 13 M30.84 23.56 L41.4 13 L30.84 2.44"/></g><g data-part="b"><path class="liq" d="M4 35 L41.4 35 M30.84 45.56 L41.4 35 L30.84 24.44"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M4 13 L41.4 13"/><path class="i o" d="M30.84 23.56 L41.4 13 L30.84 2.44"/></g><g data-part="b"><path class="i o" d="M4 35 L41.4 35"/><path class="i o" d="M30.84 45.56 L41.4 35 L30.84 24.44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M4 13 L41.4 13" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M30.84 23.56 L41.4 13 L30.84 2.44" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="b"><path d="M4 35 L41.4 35" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M30.84 45.56 L41.4 35 L30.84 24.44" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [3.4, 0], hold: 60, sfx: "glide"}, {verb: "slide", part: "b", by: [3.4, 0], hold: 60, delay: 110, sfx: "none"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-right-simple",
  label: "Arrow right simple",
  group: "Arrows & navigation",
  story: "Arrow dashes right and springs back",
  color: "#2F9BFF",
  simple: "arrow-right",
  line: `<g data-part="arrow"><path class="liq" d="M39.51 24 L6.8 24 M30.21 34.6 L39.51 24 L30.21 13.4"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M39.51 24 L6.8 24"/><path class="i o" d="M30.21 34.6 L39.51 24 L30.21 13.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M39.51 24 L6.8 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M30.21 34.6 L39.51 24 L30.21 13.4" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "glide", part: "arrow", by: [3.5, 0], hold: 200, material: "whoosh"}],
};

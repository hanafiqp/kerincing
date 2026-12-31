// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-right-thin-simple",
  label: "Arrow right thin simple",
  group: "Arrow ways",
  story: "Glides right on a long tail",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-right-thin",
  line: `<g data-part="arrow"><path class="liq" d="M4 24 L43 24 M33 13.4 L43.6 24 L33 34.6"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M4 24 L43 24"/><path class="i o" d="M33 13.4 L43.6 24 L33 34.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M4 24 L43 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M33 13.4 L43.6 24 L33 34.6" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [4, 0], hold: 120, sfx: "glide"}],
};

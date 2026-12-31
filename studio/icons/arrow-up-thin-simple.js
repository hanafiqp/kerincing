// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-thin-simple",
  label: "Arrow up thin simple",
  group: "Arrow ways",
  story: "Glides up on a long tail",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-up-thin",
  line: `<g data-part="arrow"><path class="liq" d="M24 44 L24 5 M13.4 15 L24 4.4 L34.6 15"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 44 L24 5"/><path class="i o" d="M13.4 15 L24 4.4 L34.6 15"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 44 L24 5" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M13.4 15 L24 4.4 L34.6 15" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -4], hold: 120, sfx: "rise"}],
};

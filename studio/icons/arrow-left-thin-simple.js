// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-thin-simple",
  label: "Arrow left thin simple",
  group: "Arrow ways",
  story: "Glides left on a long tail",
  color: "#FFB21F",
  body: "ui",
  size: 0.8,
  simple: "arrow-left-thin",
  line: `<g data-part="arrow"><path class="liq" d="M44 24 L5 24 M15 13.4 L4.4 24 L15 34.6"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M44 24 L5 24"/><path class="i o" d="M15 13.4 L4.4 24 L15 34.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M44 24 L5 24" fill="none" stroke="#FFB21F" stroke-width="4.8"/><path d="M15 13.4 L4.4 24 L15 34.6" fill="none" stroke="#FFB21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-4, 0], hold: 120, sfx: "glide"}],
};

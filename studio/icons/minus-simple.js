// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "minus-simple",
  label: "Minus simple",
  group: "Basics",
  story: "Slides aside and back",
  color: "#FF8F4A",
  body: "ui",
  size: 1.1,
  simple: "minus",
  line: `<g data-part="sign"><path class="liq" d="M6 24 H42"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M6 24 H42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M6 24 H42" fill="none" stroke="#FF8F4A" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "slide", part: "sign", by: [-5, 0], hold: 80, sfx: "remove"}],
};

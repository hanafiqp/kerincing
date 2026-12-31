// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "less-equal-simple",
  label: "Less equal simple",
  group: "Math",
  story: "Points to the smaller side",
  color: "#16B8C4",
  body: "ui",
  size: 0.6,
  simple: "less-equal",
  line: `<g data-part="sign"><path class="liq" d="M38 6 L11 18.4 L38 30.8 M10.6 41 L38 41"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M38 6 L11 18.4 L38 30.8"/><path class="i o" d="M10.6 41 L38 41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M38 6 L11 18.4 L38 30.8" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M10.6 41 L38 41" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [-4, 0], hold: 40, sfx: "lesser"}],
};

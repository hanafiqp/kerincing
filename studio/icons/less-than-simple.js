// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "less-than-simple",
  label: "Less than simple",
  group: "Basics",
  story: "Points to the smaller one",
  color: "#16B8C4",
  body: "ui",
  size: 0.8,
  simple: "less-than",
  line: `<g data-part="sign"><path class="liq" d="M39.6 7.6 L13.21 22.52 Q10.6 24 13.21 25.48 L39.6 40.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M39.6 7.6 L13.21 22.52 Q10.6 24 13.21 25.48 L39.6 40.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M39.6 7.6 L13.21 22.52 Q10.6 24 13.21 25.48 L39.6 40.4" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [-4, 0], hold: 60, sfx: "lesser"}],
};

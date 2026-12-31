// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "greater-than-simple",
  label: "Greater than simple",
  group: "Basics",
  story: "Points to the bigger one",
  color: "#FF8F4A",
  body: "ui",
  size: 0.8,
  simple: "greater-than",
  line: `<g data-part="sign"><path class="liq" d="M8.4 7.6 L34.79 22.52 Q37.4 24 34.79 25.48 L8.4 40.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M8.4 7.6 L34.79 22.52 Q37.4 24 34.79 25.48 L8.4 40.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M8.4 7.6 L34.79 22.52 Q37.4 24 34.79 25.48 L8.4 40.4" fill="none" stroke="#FF8F4A" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [4, 0], hold: 60, sfx: "greater"}],
};

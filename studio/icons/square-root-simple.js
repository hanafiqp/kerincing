// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "square-root-simple",
  label: "Square root simple",
  group: "Basics",
  story: "Finds the root",
  color: "#2FC274",
  body: "ui",
  size: 0.8,
  simple: "square-root",
  line: `<g data-part="sign"><path class="liq" d="M4.8 25.6 L8.8 25.6 Q11.4 25.6 12.56 27.93 L17.44 37.67 Q18.6 40 19.29 37.49 L26.71 10.51 Q27.4 8 30 8 L43.4 8"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M4.8 25.6 L8.8 25.6 Q11.4 25.6 12.56 27.93 L17.44 37.67 Q18.6 40 19.29 37.49 L26.71 10.51 Q27.4 8 30 8 L43.4 8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M4.8 25.6 L8.8 25.6 Q11.4 25.6 12.56 27.93 L17.44 37.67 Q18.6 40 19.29 37.49 L26.71 10.51 Q27.4 8 30 8 L43.4 8" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [0, -3.4], hold: 60, sfx: "root"}],
};

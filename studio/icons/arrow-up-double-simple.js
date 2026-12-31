// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-double-simple",
  label: "Arrow up double simple",
  group: "Arrow ways",
  story: "Two heads push up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-up-double",
  line: `<g data-part="arrow"><path class="liq" d="M24 44 L24 7 M10 19 L24 5.4 L38 19 M10 32 L22.57 19.79 Q24 18.4 25.43 19.79 L38 32"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 44 L24 7"/><path class="i o" d="M10 19 L24 5.4 L38 19"/><path class="i o" d="M10 32 L22.57 19.79 Q24 18.4 25.43 19.79 L38 32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 44 L24 7" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M10 19 L24 5.4 L38 19" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M10 32 L22.57 19.79 Q24 18.4 25.43 19.79 L38 32" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, -3.6], hold: 120, sfx: "leapup", beats: 2}],
};

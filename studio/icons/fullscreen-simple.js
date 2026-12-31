// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fullscreen-simple",
  label: "Fullscreen simple",
  group: "Arrows & navigation",
  story: "Corners spring out, the screen grows",
  color: "#FFB020",
  simple: "fullscreen",
  line: `<g data-part="cornerTL"><path class="liq" d="M6.5 17 V11.5 A5 5 0 0 1 11.5 6.5 H17"/></g><g data-part="cornerTR"><path class="liq" d="M31 6.5 H36.5 A5 5 0 0 1 41.5 11.5 V17"/></g><g data-part="cornerBL"><path class="liq" d="M17 41.5 H11.5 A5 5 0 0 1 6.5 36.5 V31"/></g><g data-part="cornerBR"><path class="liq" d="M41.5 31 V36.5 A5 5 0 0 1 36.5 41.5 H31"/></g>`,
  glyph: `<g data-part="cornerTL"><path class="i o" d="M6.5 17 V11.5 A5 5 0 0 1 11.5 6.5 H17"/></g><g data-part="cornerTR"><path class="i o" d="M31 6.5 H36.5 A5 5 0 0 1 41.5 11.5 V17"/></g><g data-part="cornerBL"><path class="i o" d="M17 41.5 H11.5 A5 5 0 0 1 6.5 36.5 V31"/></g><g data-part="cornerBR"><path class="i o" d="M41.5 31 V36.5 A5 5 0 0 1 36.5 41.5 H31"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cornerTL"><path d="M6.5 17 V11.5 A5 5 0 0 1 11.5 6.5 H17" fill="none" stroke="#FFB020" stroke-width="4.8"/></g><g data-part="cornerTR"><path d="M31 6.5 H36.5 A5 5 0 0 1 41.5 11.5 V17" fill="none" stroke="#FFB020" stroke-width="4.8"/></g><g data-part="cornerBL"><path d="M17 41.5 H11.5 A5 5 0 0 1 6.5 36.5 V31" fill="none" stroke="#FFB020" stroke-width="4.8"/></g><g data-part="cornerBR"><path d="M41.5 31 V36.5 A5 5 0 0 1 36.5 41.5 H31" fill="none" stroke="#FFB020" stroke-width="4.8"/></g></g></svg>`,
  parts: {cornerTL: null, cornerTR: null, cornerBL: null, cornerBR: null},
  motion: [{verb: "slide", part: "cornerTL", by: [-2.5, -2.5], hold: 300, material: "none", sfx: "grow"}, {verb: "slide", part: "cornerTR", by: [2.5, -2.5], hold: 300, material: "none"}, {verb: "slide", part: "cornerBL", by: [-2.5, 2.5], hold: 300, material: "none"}, {verb: "slide", part: "cornerBR", by: [2.5, 2.5], hold: 300, material: "none"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-stairs-up-simple",
  label: "Arrow stairs up simple",
  group: "Arrow ways",
  story: "Climbs step by step",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-stairs-up",
  line: `<g data-part="steps"><path class="liq" d="M4 43 L15 43 L15 33 L26 33 L26 23 L37 23 L37 14"/></g><g data-part="arrow"><path class="liq" d="M6 27 L24.9 7.16 M25.21 20.19 L24.9 7.16 L11.87 7.48"/></g>`,
  glyph: `<g data-part="steps"><path class="i o" d="M4 43 L15 43 L15 33 L26 33 L26 23 L37 23 L37 14"/></g><g data-part="arrow"><path class="i o" d="M6 27 L24.9 7.16"/><path class="i o" d="M25.21 20.19 L24.9 7.16 L11.87 7.48"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="steps"><path d="M4 43 L15 43 L15 33 L26 33 L26 23 L37 23 L37 14" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="arrow"><path d="M6 27 L24.9 7.16" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M25.21 20.19 L24.9 7.16 L11.87 7.48" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {steps: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [2.6, -2.6], hold: 120, sfx: "stepup", beats: 2}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-stairs-down-simple",
  label: "Arrow stairs down simple",
  group: "Arrow ways",
  story: "Goes down step by step",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrow-stairs-down",
  line: `<g data-part="steps"><path class="liq" d="M4 14 L11 14 L11 23 L22 23 L22 33 L33 33 L33 43 L44 43"/></g><g data-part="arrow"><path class="liq" d="M22 5 L41.87 24.87 M28.84 24.87 L41.87 24.87 L41.87 11.84"/></g>`,
  glyph: `<g data-part="steps"><path class="i o" d="M4 14 L11 14 L11 23 L22 23 L22 33 L33 33 L33 43 L44 43"/></g><g data-part="arrow"><path class="i o" d="M22 5 L41.87 24.87"/><path class="i o" d="M28.84 24.87 L41.87 24.87 L41.87 11.84"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="steps"><path d="M4 14 L11 14 L11 23 L22 23 L22 33 L33 33 L33 43 L44 43" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="arrow"><path d="M22 5 L41.87 24.87" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M28.84 24.87 L41.87 24.87 L41.87 11.84" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {steps: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [2.6, 2.6], hold: 120, sfx: "stepdown", beats: 2}],
};

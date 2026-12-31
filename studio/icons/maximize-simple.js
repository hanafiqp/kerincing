// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "maximize-simple",
  label: "Maximize simple",
  group: "Cursors & actions",
  story: "Arrows push out to the corners",
  color: "#16C2B0",
  body: "ui",
  size: 1,
  simple: "maximize",
  line: `<g data-part="up"><path class="liq" d="M28 20 L41 7 M29 7 H41 V19"/></g><g data-part="down"><path class="liq" d="M20 28 L7 41 M7 29 V41 H19"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M28 20 L41 7"/><path class="i o" d="M29 7 H41 V19"/></g><g data-part="down"><path class="i o" d="M20 28 L7 41"/><path class="i o" d="M7 29 V41 H19"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M28 20 L41 7" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M29 7 H41 V19" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="down"><path d="M20 28 L7 41" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M7 29 V41 H19" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {up: null, down: null},
  motion: [{verb: "slide", sfx: "grow", part: "up", by: [2.5, -2.5], hold: 260, material: "none"}, {verb: "slide", sfx: "none", part: "down", by: [-2.5, 2.5], hold: 260, material: "none"}],
};

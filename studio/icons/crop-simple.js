// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "crop-simple",
  label: "Crop simple",
  group: "Editing & text",
  story: "Crop handles squeeze in, spring back",
  color: "#6C63FF",
  simple: "crop",
  line: `<g data-part="high"><path class="liq" d="M13 5 V30 A5 5 0 0 0 18 35 H43"/></g><g data-part="low"><path class="liq" d="M5 13 H30 A5 5 0 0 1 35 18 V43"/></g>`,
  glyph: `<g data-part="high"><path class="i o" d="M13 5 V30 A5 5 0 0 0 18 35 H43"/></g><g data-part="low"><path class="i o" d="M5 13 H30 A5 5 0 0 1 35 18 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="high"><path d="M13 5 V30 A5 5 0 0 0 18 35 H43" fill="none" stroke="#6C63FF" stroke-width="4.8"/></g><g data-part="low"><path d="M5 13 H30 A5 5 0 0 1 35 18 V43" fill="none" stroke="#6C63FF" stroke-width="4.8"/></g></g></svg>`,
  parts: {high: null, low: null},
  motion: [{verb: "slide", sfx: "shutter", part: "high", by: [-2, 2], hold: 260, material: "none"}, {verb: "slide", part: "low", by: [2, -2], hold: 260, material: "none"}],
};

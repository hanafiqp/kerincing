// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-down-simple",
  label: "Arrows down simple",
  group: "Arrow ways",
  story: "Two arrows race down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrows-down",
  line: `<g data-part="a"><path class="liq" d="M35 4 L35 41.4 M24.44 30.84 L35 41.4 L45.56 30.84"/></g><g data-part="b"><path class="liq" d="M13 4 L13 41.4 M2.44 30.84 L13 41.4 L23.56 30.84"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M35 4 L35 41.4"/><path class="i o" d="M24.44 30.84 L35 41.4 L45.56 30.84"/></g><g data-part="b"><path class="i o" d="M13 4 L13 41.4"/><path class="i o" d="M2.44 30.84 L13 41.4 L23.56 30.84"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M35 4 L35 41.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M24.44 30.84 L35 41.4 L45.56 30.84" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="b"><path d="M13 4 L13 41.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M2.44 30.84 L13 41.4 L23.56 30.84" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, 3.4], hold: 60, sfx: "fall"}, {verb: "slide", part: "b", by: [0, 3.4], hold: 60, delay: 110, sfx: "none"}],
};

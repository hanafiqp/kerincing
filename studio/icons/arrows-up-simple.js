// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-up-simple",
  label: "Arrows up simple",
  group: "Arrow ways",
  story: "Two arrows race up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrows-up",
  line: `<g data-part="a"><path class="liq" d="M13 44 L13 6.6 M23.56 17.16 L13 6.6 L2.44 17.16"/></g><g data-part="b"><path class="liq" d="M35 44 L35 6.6 M45.56 17.16 L35 6.6 L24.44 17.16"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M13 44 L13 6.6"/><path class="i o" d="M23.56 17.16 L13 6.6 L2.44 17.16"/></g><g data-part="b"><path class="i o" d="M35 44 L35 6.6"/><path class="i o" d="M45.56 17.16 L35 6.6 L24.44 17.16"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M13 44 L13 6.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M23.56 17.16 L13 6.6 L2.44 17.16" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="b"><path d="M35 44 L35 6.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M45.56 17.16 L35 6.6 L24.44 17.16" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, -3.4], hold: 60, sfx: "rise"}, {verb: "slide", part: "b", by: [0, -3.4], hold: 60, delay: 110, sfx: "none"}],
};

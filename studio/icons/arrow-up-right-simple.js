// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-right-simple",
  label: "Arrow up right simple",
  group: "Chevrons & corners",
  story: "Arrow shoots to the corner and back",
  color: "#16C2B0",
  body: "ui",
  size: 0.5,
  simple: "arrow-up-right",
  line: `<g data-part="arrow"><path class="liq" d="M9 39 L39.5 8.5 M17 8.5 H39.5 V31"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M9 39 L39.5 8.5"/><path class="i o" d="M17 8.5 H39.5 V31"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M9 39 L39.5 8.5" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M17 8.5 H39.5 V31" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "rise", part: "arrow", by: [3, -3], hold: 200, material: "whoosh"}],
};

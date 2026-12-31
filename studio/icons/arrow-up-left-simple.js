// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-left-simple",
  label: "Arrow up left simple",
  group: "Basic arrows",
  story: "Arrow flies up to the corner",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "arrow-up-left",
  line: `<g data-part="arrow"><path class="liq" d="M40 40 L8.13 8.13 M26.46 8.13 L8.13 8.13 L8.13 26.46"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M40 40 L8.13 8.13"/><path class="i o" d="M26.46 8.13 L8.13 8.13 L8.13 26.46"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M40 40 L8.13 8.13" fill="none" stroke="#F06595" stroke-width="4.8"/><path d="M26.46 8.13 L8.13 8.13 L8.13 26.46" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-3, -3], hold: 120, sfx: "rise"}],
};

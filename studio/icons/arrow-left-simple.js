// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-simple",
  label: "Arrow left simple",
  group: "Arrows & navigation",
  story: "Arrow dashes left and springs back",
  color: "#FFC21A",
  simple: "arrow-left",
  line: `<g data-part="arrow"><path class="liq" d="M8.49 24 L41.2 24 M17.79 13.4 L8.49 24 L17.79 34.6"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M8.49 24 L41.2 24"/><path class="i o" d="M17.79 13.4 L8.49 24 L17.79 34.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M8.49 24 L41.2 24" fill="none" stroke="#FFC21A" stroke-width="4.8"/><path d="M17.79 13.4 L8.49 24 L17.79 34.6" fill="none" stroke="#FFC21A" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", sfx: "glide", part: "arrow", by: [-4, 0], hold: 200, material: "whoosh"}],
};

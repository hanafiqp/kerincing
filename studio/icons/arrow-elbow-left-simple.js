// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-elbow-left-simple",
  label: "Arrow elbow left simple",
  group: "Arrows & navigation",
  story: "Turns back the other way",
  color: "#16B8C4",
  body: "ui",
  size: 0.2,
  simple: "arrow-elbow-left",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M39 5 L39 23 Q39 29 33 29 L14 29"/><path class="liq" d="M14 29 L4.96 29.13 M18.11 21.41 L4.96 29.13 L17.99 36.7"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M39 5 L39 23 Q39 29 33 29 L14 29"/><path class="i o" d="M14 29 L4.96 29.13"/><path class="i o" d="M18.11 21.41 L4.96 29.13 L17.99 36.7"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M39 5 L39 23 Q39 29 33 29 L14 29" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M14 29 L4.96 29.13" fill="none" stroke="#16B8C4" stroke-width="4.8"/><path d="M18.11 21.41 L4.96 29.13 L17.99 36.7" fill="none" stroke="#16B8C4" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [-4, 0], hold: 50, sfx: "bend"}],
};

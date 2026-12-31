// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-dashed-simple",
  label: "Arrow dashed simple",
  group: "Arrows & navigation",
  story: "Step by step",
  color: "#8B5CF6",
  body: "ui",
  size: 0.2,
  simple: "arrow-dashed",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M3.2 24 L11.8 24"/><path class="liq" d="M16.2 24 L25.8 24"/><path class="liq" d="M25.8 24 L44.24 23.87 M28.04 33.21 L44.24 23.87 L28.15 14.68"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M3.2 24 L11.8 24"/><path class="i o" d="M16.2 24 L25.8 24"/><path class="i o" d="M25.8 24 L44.24 23.87"/><path class="i o" d="M28.04 33.21 L44.24 23.87 L28.15 14.68"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M3.2 24 L11.8 24" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M16.2 24 L25.8 24" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M25.8 24 L44.24 23.87" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M28.04 33.21 L44.24 23.87 L28.15 14.68" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "typing"}],
};

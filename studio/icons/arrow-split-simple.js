// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-split-simple",
  label: "Arrow split simple",
  group: "Arrows & navigation",
  story: "One road, two ways",
  color: "#8B5CF6",
  body: "ui",
  size: 0.2,
  simple: "arrow-split",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M24 45.5 L24 26.5 M24 30 L13.67 21.26 Q11 19 11 15.5 L11 12 M24 30 L34.33 21.26 Q37 19 37 15.5 L37 12"/><path class="liq" d="M11 12 L10.87 4.16 M16.77 13.92 L10.87 4.16 L5.11 13.8"/><path class="liq" d="M37 12 L36.87 4.16 M42.77 13.92 L36.87 4.16 L31.11 13.8"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M24 45.5 L24 26.5"/><path class="i o" d="M24 30 L13.67 21.26 Q11 19 11 15.5 L11 12"/><path class="i o" d="M24 30 L34.33 21.26 Q37 19 37 15.5 L37 12"/><path class="i o" d="M11 12 L10.87 4.16"/><path class="i o" d="M16.77 13.92 L10.87 4.16 L5.11 13.8"/><path class="i o" d="M37 12 L36.87 4.16"/><path class="i o" d="M42.77 13.92 L36.87 4.16 L31.11 13.8"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M24 45.5 L24 26.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M24 30 L13.67 21.26 Q11 19 11 15.5 L11 12" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M24 30 L34.33 21.26 Q37 19 37 15.5 L37 12" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M11 12 L10.87 4.16" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M16.77 13.92 L10.87 4.16 L5.11 13.8" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M37 12 L36.87 4.16" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M42.77 13.92 L36.87 4.16 L31.11 13.8" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "split"}],
};

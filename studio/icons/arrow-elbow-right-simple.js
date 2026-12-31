// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-elbow-right-simple",
  label: "Arrow elbow right simple",
  group: "Arrows & navigation",
  story: "Turns the corner",
  color: "#4A90FF",
  body: "ui",
  size: 0.2,
  simple: "arrow-elbow-right",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M9 5 L9 23 Q9 29 15 29 L34 29"/><path class="liq" d="M34 29 L43.04 28.87 M29.89 36.59 L43.04 28.87 L30.01 21.3"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M9 5 L9 23 Q9 29 15 29 L34 29"/><path class="i o" d="M34 29 L43.04 28.87"/><path class="i o" d="M29.89 36.59 L43.04 28.87 L30.01 21.3"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M9 5 L9 23 Q9 29 15 29 L34 29" fill="none" stroke="#4A90FF" stroke-width="4.8"/><path d="M34 29 L43.04 28.87" fill="none" stroke="#4A90FF" stroke-width="4.8"/><path d="M29.89 36.59 L43.04 28.87 L30.01 21.3" fill="none" stroke="#4A90FF" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "bend"}],
};

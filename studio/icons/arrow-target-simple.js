// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-target-simple",
  label: "Arrow target simple",
  group: "Arrows & navigation",
  story: "Lands on the dot",
  color: "#FF5263",
  accent: "#5B6BD6",
  body: "ui",
  size: 0.2,
  simple: "arrow-target",
  line: `<g data-part="all"><g data-part="dot"><path class="s" d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z"/></g><g data-part="arrow"><path d="M24 2.3 L24 20.7"/><path d="M24 20.7 L23.87 27.84 M31.04 15.71 L23.87 27.84 L16.84 15.83"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="dot"><path class="b" d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z"/></g><g data-part="arrow"><path class="i" d="M24 2.3 L24 20.7"/><path class="i" d="M24 20.7 L23.87 27.84"/><path class="i" d="M31.04 15.71 L23.87 27.84 L16.84 15.83"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="dot"><path d="M18.4 39 A5.6 5.6 0 1 0 29.6 39 A5.6 5.6 0 1 0 18.4 39 Z" fill="#FF5263" stroke="#FF5263"/></g><g data-part="arrow"><path d="M24 2.3 L24 20.7" fill="none" stroke="#FF5263"/><path d="M24 20.7 L23.87 27.84" fill="none" stroke="#FF5263"/><path d="M31.04 15.71 L23.87 27.84 L16.84 15.83" fill="none" stroke="#FF5263"/></g></g></g></svg>`,
  parts: {all: null, dot: "all", arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "drop"}],
};

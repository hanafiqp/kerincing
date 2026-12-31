// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-up-simple",
  label: "Arrow big up simple",
  group: "Arrows & navigation",
  story: "A big push up",
  color: "#2FC274",
  body: "ui",
  size: 0.2,
  simple: "arrow-big-up",
  line: `<g data-part="all"><g data-part="arrow"><path class="s" d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="b" d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z" fill="#2FC274" stroke="#2FC274"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "rise"}],
};

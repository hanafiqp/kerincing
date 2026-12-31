// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-down-simple",
  label: "Arrow big down simple",
  group: "Arrows & navigation",
  story: "A big drop",
  color: "#FF8A3D",
  body: "ui",
  size: 0.2,
  simple: "arrow-big-down",
  line: `<g data-part="all"><g data-part="arrow"><path class="s" d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="b" d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M22 43.4 A3 3 0 0 0 26 43.4 L43 26 A2.6 2.6 0 0 0 41 21.6 L33 21.6 L33 7 A3 3 0 0 0 30 4 L18 4 A3 3 0 0 0 15 7 L15 21.6 L7 21.6 A2.6 2.6 0 0 0 5 26 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [0, 4], hold: 50, sfx: "fall"}],
};

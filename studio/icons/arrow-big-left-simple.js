// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-left-simple",
  label: "Arrow big left simple",
  group: "Arrows & navigation",
  story: "A big step back",
  color: "#FF5C93",
  body: "ui",
  size: 0.2,
  simple: "arrow-big-left",
  line: `<g data-part="all"><g data-part="arrow"><path class="s" d="M4.6 26 A3 3 270 0 1 4.6 22 L22 5 A2.6 2.6 270 0 1 26.4 7 L26.4 15 L41 15 A3 3 270 0 1 44 18 L44 30 A3 3 270 0 1 41 33 L26.4 33 L26.4 41 A2.6 2.6 270 0 1 22 43 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="b" d="M4.6 26 A3 3 270 0 1 4.6 22 L22 5 A2.6 2.6 270 0 1 26.4 7 L26.4 15 L41 15 A3 3 270 0 1 44 18 L44 30 A3 3 270 0 1 41 33 L26.4 33 L26.4 41 A2.6 2.6 270 0 1 22 43 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M4.6 26 A3 3 270 0 1 4.6 22 L22 5 A2.6 2.6 270 0 1 26.4 7 L26.4 15 L41 15 A3 3 270 0 1 44 18 L44 30 A3 3 270 0 1 41 33 L26.4 33 L26.4 41 A2.6 2.6 270 0 1 22 43 Z" fill="#FF5C93" stroke="#FF5C93"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [-4, 0], hold: 50, sfx: "glide"}],
};

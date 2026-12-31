// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-right-simple",
  label: "Arrow big right simple",
  group: "Arrows & navigation",
  story: "A big step forward",
  color: "#4A90FF",
  body: "ui",
  size: 0.2,
  simple: "arrow-big-right",
  line: `<g data-part="all"><g data-part="arrow"><path class="s" d="M43.4 22 A3 3 90 0 1 43.4 26 L26 43 A2.6 2.6 90 0 1 21.6 41 L21.6 33 L7 33 A3 3 90 0 1 4 30 L4 18 A3 3 90 0 1 7 15 L21.6 15 L21.6 7 A2.6 2.6 90 0 1 26 5 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="b" d="M43.4 22 A3 3 90 0 1 43.4 26 L26 43 A2.6 2.6 90 0 1 21.6 41 L21.6 33 L7 33 A3 3 90 0 1 4 30 L4 18 A3 3 90 0 1 7 15 L21.6 15 L21.6 7 A2.6 2.6 90 0 1 26 5 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M43.4 22 A3 3 90 0 1 43.4 26 L26 43 A2.6 2.6 90 0 1 21.6 41 L21.6 33 L7 33 A3 3 90 0 1 4 30 L4 18 A3 3 90 0 1 7 15 L21.6 15 L21.6 7 A2.6 2.6 90 0 1 26 5 Z" fill="#4A90FF" stroke="#4A90FF"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "glide"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "postage-stamp-simple",
  label: "Postage stamp simple",
  group: "Trips",
  story: "Licked and stuck",
  color: "#FF5263",
  accent: "#FFD9A8",
  body: "paper",
  size: 0.1,
  simple: "postage-stamp",
  line: `<g data-part="all"><g data-part="edge"><path class="s" d="M6 6 L11 6 A3 3 0 0 0 17 6 L21 6 A3 3 0 0 0 27 6 L31 6 A3 3 0 0 0 37 6 L42 6 L42 11 A3 3 0 0 0 42 17 L42 21 A3 3 0 0 0 42 27 L42 31 A3 3 0 0 0 42 37 L42 42 L37 42 A3 3 0 0 0 31 42 L27 42 A3 3 0 0 0 21 42 L17 42 A3 3 0 0 0 11 42 L6 42 L6 37 A3 3 0 0 0 6 31 L6 27 A3 3 0 0 0 6 21 L6 17 A3 3 0 0 0 6 11 Z"/></g><g data-part="face"><path class="s lt" d="M20 17 H28 A3 3 0 0 1 31 20 V28 A3 3 0 0 1 28 31 H20 A3 3 0 0 1 17 28 V20 A3 3 0 0 1 20 17 Z"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="edge"><path class="b" d="M6 6 L11 6 A3 3 0 0 0 17 6 L21 6 A3 3 0 0 0 27 6 L31 6 A3 3 0 0 0 37 6 L42 6 L42 11 A3 3 0 0 0 42 17 L42 21 A3 3 0 0 0 42 27 L42 31 A3 3 0 0 0 42 37 L42 42 L37 42 A3 3 0 0 0 31 42 L27 42 A3 3 0 0 0 21 42 L17 42 A3 3 0 0 0 11 42 L6 42 L6 37 A3 3 0 0 0 6 31 L6 27 A3 3 0 0 0 6 21 L6 17 A3 3 0 0 0 6 11 Z"/></g><g data-part="face"><path class="ko i" d="M20 17 H28 A3 3 0 0 1 31 20 V28 A3 3 0 0 1 28 31 H20 A3 3 0 0 1 17 28 V20 A3 3 0 0 1 20 17 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="edge"><path d="M6 6 L11 6 A3 3 0 0 0 17 6 L21 6 A3 3 0 0 0 27 6 L31 6 A3 3 0 0 0 37 6 L42 6 L42 11 A3 3 0 0 0 42 17 L42 21 A3 3 0 0 0 42 27 L42 31 A3 3 0 0 0 42 37 L42 42 L37 42 A3 3 0 0 0 31 42 L27 42 A3 3 0 0 0 21 42 L17 42 A3 3 0 0 0 11 42 L6 42 L6 37 A3 3 0 0 0 6 31 L6 27 A3 3 0 0 0 6 21 L6 17 A3 3 0 0 0 6 11 Z" fill="#FF5263" stroke="#FF5263"/></g><g data-part="face"><path d="M20 17 H28 A3 3 0 0 1 31 20 V28 A3 3 0 0 1 28 31 H20 A3 3 0 0 1 17 28 V20 A3 3 0 0 1 20 17 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {all: null, edge: "all", face: "all"},
  motion: [{verb: "press", part: "all", depth: 2.6, sfx: "stamp"}],
};

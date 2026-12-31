// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stairs-simple",
  label: "Stairs simple",
  group: "Buildings",
  story: "Climb one step at a time",
  color: "#8B5CF6",
  body: "stone",
  size: 3,
  simple: "stairs",
  line: `<g data-part="all"><path class="s" d="M5.5 42 V33 H14.7 V24 H23.8 V15 H33 V6 H42 V42 Z"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M5.5 42 V33 H14.7 V24 H23.8 V15 H33 V6 H42 V42 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M5.5 42 V33 H14.7 V24 H23.8 V15 H33 V6 H42 V42 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "slide", part: "all", by: [3, -3], hold: 50, sfx: "chop", beats: 2}],
};

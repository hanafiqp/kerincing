// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-simple",
  label: "Bookmark simple",
  group: "Interface",
  story: "Ribbon tugs down, springs back up",
  color: "#FF6B57",
  simple: "bookmark",
  line: `<g data-part="ribbon"><path class="s" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z" fill="#FF6B57" stroke="#FF6B57"/></g></g></svg>`,
  parts: {ribbon: null},
  motion: [{verb: "slide", part: "ribbon", by: [0, 3.5], hold: 260, material: "drawer", sfx: "tuck"}],
};

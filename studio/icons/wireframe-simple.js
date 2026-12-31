// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wireframe-simple",
  label: "Wireframe simple",
  group: "Layout",
  story: "Sketchy boxes wobble",
  color: "#7C8DB5",
  body: "paper",
  size: 0.7,
  simple: "wireframe",
  line: `<g data-part="all"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M7 8 L41 40 M41 8 L7 40"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M7 8 L41 40"/><path class="ko i" d="M41 8 L7 40"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M7 8 L41 40" fill="none" stroke="#fff"/><path d="M41 8 L7 40" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [24, 24], amp: 5, cycles: 2, tone: "none", sfx: "write"}],
};

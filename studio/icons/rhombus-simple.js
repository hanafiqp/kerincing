// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rhombus-simple",
  label: "Rhombus simple",
  group: "Basics",
  story: "Glints",
  color: "#FF6FA5",
  body: "glass",
  size: 0.7,
  simple: "rhombus",
  line: `<g data-part="sign"><path class="s" d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z"/></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M41.76 19.76 Q46 24 41.76 28.24 L28.24 41.76 Q24 46 19.76 41.76 L6.24 28.24 Q2 24 6.24 19.76 L19.76 6.24 Q24 2 28.24 6.24 Z" fill="#FF6FA5" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "pop", part: "sign", scale: 1.14, sfx: "corners"}],
};

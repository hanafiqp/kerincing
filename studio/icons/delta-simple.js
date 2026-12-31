// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "delta-simple",
  label: "Delta simple",
  group: "Math",
  story: "Something changed",
  color: "#2FC274",
  body: "ui",
  size: 0.6,
  simple: "delta",
  line: `<g data-part="sign"><path class="s" d="M24 7 L42 40.6 L6 40.6 L24 7 Z"/></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M24 7 L42 40.6 L6 40.6 L24 7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M24 7 L42 40.6 L6 40.6 L24 7 Z" fill="#2FC274" stroke="#2FC274"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "pop", scale: 1.13, sfx: "greek"}],
};

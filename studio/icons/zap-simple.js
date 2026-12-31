// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "zap-simple",
  label: "Zap simple",
  group: "Basic tools",
  story: "Jolts",
  color: "#FFB81C",
  body: "ui",
  size: 0.8,
  simple: "zap",
  line: `<g data-part="bolt"><path class="s" d="M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z"/></g>`,
  glyph: `<g data-part="bolt"><path class="b" d="M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bolt"><path d="M27.5 4.5 L8.5 27.5 H22 L20.5 43 L39.5 20 H26 Z" fill="#FFB81C" stroke="#FFB81C"/></g></g></svg>`,
  parts: {bolt: null},
  motion: [{verb: "slide", part: "bolt", by: [0, 3], hold: 30, sfx: "zap"}],
};

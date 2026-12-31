// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layers-simple",
  label: "Layers simple",
  group: "Editing & text",
  story: "Layers lift apart and stack back",
  color: "#10B981",
  accent: "#7FE0B8",
  simple: "layers",
  line: `<g data-part="top"><path class="s" d="M24 5 L43 15 L24 25 L5 15 Z"/></g><g data-part="middle"><path d="M5 24 L24 34 L43 24"/></g><path d="M5 33 L24 43 L43 33"/>`,
  glyph: `<g data-part="top"><path class="b" d="M24 5 L43 15 L24 25 L5 15 Z"/></g><g data-part="middle"><path class="i" d="M5 24 L24 34 L43 24"/></g><path class="i" d="M5 33 L24 43 L43 33"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M24 5 L43 15 L24 25 L5 15 Z" fill="#10B981" stroke="#10B981"/></g><g data-part="middle"><path d="M5 24 L24 34 L43 24" fill="none" stroke="#10B981"/></g><path d="M5 33 L24 43 L43 33" fill="none" stroke="#10B981"/></g></svg>`,
  parts: {top: null, middle: null},
  motion: [{verb: "slide", part: "top", by: [0, -2.8], hold: 260, material: "none", sfx: "swoosh"}, {verb: "slide", part: "middle", by: [0, -1.4], hold: 260, material: "none", delay: 40}],
};

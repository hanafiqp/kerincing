// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-commit-simple",
  label: "Git commit simple",
  group: "Code & git",
  story: "A commit slides along, clicks home",
  color: "#8B5CF6",
  accent: "#34C96B",
  body: "ui",
  size: 0.8,
  simple: "git-commit",
  line: `<g data-part="node"><path class="s" d="M34 24 A10 10 0 0 1 24 34 A10 10 0 0 1 14 24 A10 10 0 0 1 24 14 A10 10 0 0 1 34 24 Z"/><path d="M4.5 24 H14 M34 24 H43.5"/></g>`,
  glyph: `<g data-part="node"><path class="b" d="M34 24 A10 10 0 0 1 24 34 A10 10 0 0 1 14 24 A10 10 0 0 1 24 14 A10 10 0 0 1 34 24 Z"/><path class="i" d="M4.5 24 H14"/><path class="i" d="M34 24 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="node"><path d="M34 24 A10 10 0 0 1 24 34 A10 10 0 0 1 14 24 A10 10 0 0 1 24 14 A10 10 0 0 1 34 24 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M4.5 24 H14" fill="none" stroke="#8B5CF6"/><path d="M34 24 H43.5" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {node: null},
  motion: [{verb: "slide", part: "node", by: [-2, 0], hold: 80, material: "switch", sfx: "ping"}, {verb: "pop", part: "node", scale: 1.06, delay: 420, sfx: "none"}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-merge-simple",
  label: "Git merge simple",
  group: "Code & git",
  story: "Slides out and back, then pops",
  color: "#8B5CF6",
  accent: "#34C96B",
  body: "ui",
  size: 1.3,
  simple: "git-merge",
  line: `<g data-part="trunk"><path class="s" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="s" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="s" d="M41.5 27 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 30.5 27 A5.5 5.5 0 0 1 36 21.5 A5.5 5.5 0 0 1 41.5 27 Z"/><path d="M12 15.5 C12 23 18 27 26 27 H30.5"/></g>`,
  glyph: `<g data-part="trunk"><path class="b" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="b" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path class="i" d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="b" d="M41.5 27 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 30.5 27 A5.5 5.5 0 0 1 36 21.5 A5.5 5.5 0 0 1 41.5 27 Z"/><path class="i" d="M12 15.5 C12 23 18 27 26 27 H30.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="trunk"><path d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12 15.5 V32.5" fill="none" stroke="#8B5CF6"/></g><g data-part="branch"><path d="M41.5 27 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 30.5 27 A5.5 5.5 0 0 1 36 21.5 A5.5 5.5 0 0 1 41.5 27 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12 15.5 C12 23 18 27 26 27 H30.5" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {trunk: null, branch: null},
  motion: [{verb: "slide", part: "branch", by: [-4, 0], hold: 120, material: "whoosh", sfx: "merge"}, {verb: "pop", part: "trunk", scale: 1.05, delay: 260, sfx: "none"}],
};

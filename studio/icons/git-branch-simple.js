// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-branch-simple",
  label: "Git branch simple",
  group: "Code & git",
  story: "A new branch grows off the line",
  color: "#8B5CF6",
  accent: "#34C96B",
  body: "ui",
  size: 1,
  simple: "git-branch",
  line: `<g data-part="trunk"><path class="s" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="s" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="s" d="M41.5 14 A5.5 5.5 0 0 1 36 19.5 A5.5 5.5 0 0 1 30.5 14 A5.5 5.5 0 0 1 36 8.5 A5.5 5.5 0 0 1 41.5 14 Z"/><path d="M36 19.5 C36 25.5 32.5 27.5 26 27.5 H12"/></g>`,
  glyph: `<g data-part="trunk"><path class="b" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="b" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path class="i" d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="b" d="M41.5 14 A5.5 5.5 0 0 1 36 19.5 A5.5 5.5 0 0 1 30.5 14 A5.5 5.5 0 0 1 36 8.5 A5.5 5.5 0 0 1 41.5 14 Z"/><path class="i" d="M36 19.5 C36 25.5 32.5 27.5 26 27.5 H12"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="trunk"><path d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12 15.5 V32.5" fill="none" stroke="#8B5CF6"/></g><g data-part="branch"><path d="M41.5 14 A5.5 5.5 0 0 1 36 19.5 A5.5 5.5 0 0 1 30.5 14 A5.5 5.5 0 0 1 36 8.5 A5.5 5.5 0 0 1 41.5 14 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M36 19.5 C36 25.5 32.5 27.5 26 27.5 H12" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {trunk: null, branch: null},
  motion: [{verb: "pop", part: "branch", scale: 0.1, origin: "8% 85%", sfx: "split"}],
};

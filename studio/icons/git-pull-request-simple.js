// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-pull-request-simple",
  label: "Pull request simple",
  group: "Code & git",
  story: "The arrow pulls toward the main line",
  color: "#8B5CF6",
  accent: "#34C96B",
  body: "ui",
  size: 0.9,
  simple: "git-pull-request",
  line: `<g data-part="trunk"><path class="s" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="s" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="s" d="M41.5 38 A5.5 5.5 0 0 1 36 43.5 A5.5 5.5 0 0 1 30.5 38 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 41.5 38 Z"/><path d="M36 32.5 V15.5 A5.5 5.5 0 0 0 30.5 10 H25.5 M31 4.5 L25.5 10 L31 15.5"/></g>`,
  glyph: `<g data-part="trunk"><path class="b" d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z"/><path class="b" d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z"/><path class="i" d="M12 15.5 V32.5"/></g><g data-part="branch"><path class="b" d="M41.5 38 A5.5 5.5 0 0 1 36 43.5 A5.5 5.5 0 0 1 30.5 38 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 41.5 38 Z"/><path class="i" d="M36 32.5 V15.5 A5.5 5.5 0 0 0 30.5 10 H25.5"/><path class="i" d="M31 4.5 L25.5 10 L31 15.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="trunk"><path d="M17.5 10 A5.5 5.5 0 0 1 12 15.5 A5.5 5.5 0 0 1 6.5 10 A5.5 5.5 0 0 1 12 4.5 A5.5 5.5 0 0 1 17.5 10 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M17.5 38 A5.5 5.5 0 0 1 12 43.5 A5.5 5.5 0 0 1 6.5 38 A5.5 5.5 0 0 1 12 32.5 A5.5 5.5 0 0 1 17.5 38 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12 15.5 V32.5" fill="none" stroke="#8B5CF6"/></g><g data-part="branch"><path d="M41.5 38 A5.5 5.5 0 0 1 36 43.5 A5.5 5.5 0 0 1 30.5 38 A5.5 5.5 0 0 1 36 32.5 A5.5 5.5 0 0 1 41.5 38 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M36 32.5 V15.5 A5.5 5.5 0 0 0 30.5 10 H25.5" fill="none" stroke="#8B5CF6"/><path d="M31 4.5 L25.5 10 L31 15.5" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {trunk: null, branch: null},
  motion: [{verb: "slide", part: "branch", by: [-2, 0], hold: 120, material: "whoosh", sfx: "glide"}, {verb: "pop", part: "trunk", scale: 1.05, delay: 260, sfx: "none"}],
};

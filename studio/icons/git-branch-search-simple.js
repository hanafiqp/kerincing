// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-branch-search-simple",
  label: "Git branch search simple",
  group: "Everyday actions",
  story: "Branch grows, lens looks round",
  color: "#8B5CF6",
  accent: "#46C8FF",
  body: "ui",
  size: 1,
  simple: "git-branch-search",
  line: `<g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g><path class="s" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="s" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="s" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path d="M10.44 13.92 V28.88"/>`,
  glyph: `<g data-part="mark"><path class="b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g><path class="b" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="b" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path class="i" d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="b" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path class="i" d="M10.44 13.92 V28.88"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#46C8FF" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g><path d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="branch"><path d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44" fill="none" stroke="#8B5CF6"/></g><path d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M10.44 13.92 V28.88" fill="none" stroke="#8B5CF6"/></g></svg>`,
  parts: {mark: null, branch: null},
  motion: [{verb: "pop", part: "branch", scale: 0.6, origin: "8% 85%", tone: "pop"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-branch-plus-simple",
  label: "Git branch plus simple",
  group: "Basic tools",
  story: "Branch grows, plus spins in",
  color: "#8B5CF6",
  accent: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "git-branch-plus",
  line: `<path class="s" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="s" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="s" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path d="M10.44 13.92 V28.88"/><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="b" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path class="i" d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="b" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path class="i" d="M10.44 13.92 V28.88"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="branch"><path d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44" fill="none" stroke="#8B5CF6"/></g><path d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M10.44 13.92 V28.88" fill="none" stroke="#8B5CF6"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {branch: null, mark: null},
  motion: [{verb: "pop", part: "branch", scale: 0.6, origin: "8% 85%", tone: "pop", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

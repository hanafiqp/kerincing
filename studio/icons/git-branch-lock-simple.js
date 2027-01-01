// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "git-branch-lock-simple",
  label: "Git branch lock simple",
  group: "Everyday actions",
  story: "Branch grows, lock snaps",
  color: "#8B5CF6",
  accent: "#FFC83D",
  body: "ui",
  size: 1,
  simple: "git-branch-lock",
  line: `<g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g><path class="s" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="s" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="s" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path d="M10.44 13.92 V28.88"/>`,
  glyph: `<g data-part="mark"><path class="b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g><path class="b" d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z"/><g data-part="branch"><path class="b" d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z"/><path class="i" d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44"/></g><path class="b" d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z"/><path class="i" d="M10.44 13.92 V28.88"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#FFC83D" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g><path d="M15.28 9.08 A4.84 4.84 0 0 1 10.44 13.92 A4.84 4.84 0 0 1 5.6 9.08 A4.84 4.84 0 0 1 10.44 4.24 A4.84 4.84 0 0 1 15.28 9.08 Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="branch"><path d="M36.4 12.6 A4.84 4.84 0 0 1 31.56 17.44 A4.84 4.84 0 0 1 26.72 12.6 A4.84 4.84 0 0 1 31.56 7.76 A4.84 4.84 0 0 1 36.4 12.6 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M31.56 17.44 C31.56 22.72 28.48 24.48 22.76 24.48 H10.44" fill="none" stroke="#8B5CF6"/></g><path d="M15.28 33.72 A4.84 4.84 0 0 1 10.44 38.56 A4.84 4.84 0 0 1 5.6 33.72 A4.84 4.84 0 0 1 10.44 28.88 A4.84 4.84 0 0 1 15.28 33.72 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M10.44 13.92 V28.88" fill="none" stroke="#8B5CF6"/></g></svg>`,
  parts: {mark: null, shackle: "mark", branch: null},
  motion: [{verb: "pop", part: "branch", scale: 0.6, origin: "8% 85%", tone: "pop"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};

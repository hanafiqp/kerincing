// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "yen-circle-simple",
  label: "Yen circle simple",
  group: "Signs on a circle",
  story: "Button swells, yen chimes",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "yen-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M18.23 16.56 L24 23.44 L29.77 16.56 M24 23.44 L24 31.81 M19.35 25.49 L28.65 25.49 M19.35 29.02 L28.65 29.02"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M18.23 16.56 L24 23.44 L29.77 16.56"/><path class="ko i" d="M24 23.44 L24 31.81"/><path class="ko i" d="M19.35 25.49 L28.65 25.49"/><path class="ko i" d="M19.35 29.02 L28.65 29.02"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M18.23 16.56 L24 23.44 L29.77 16.56" fill="none" stroke="#fff"/><path d="M24 23.44 L24 31.81" fill="none" stroke="#fff"/><path d="M19.35 25.49 L28.65 25.49" fill="none" stroke="#fff"/><path d="M19.35 29.02 L28.65 29.02" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "coin", delay: 150, sfxAt: 0}],
};

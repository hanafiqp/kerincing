// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-circle-simple",
  label: "Terminal circle simple",
  group: "Basic circles",
  story: "Button swells, cursor types",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "terminal-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.23 17.91 L22.32 24 L16.23 30.09 M25.47 30.3 L32.19 30.3"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.23 17.91 L22.32 24 L16.23 30.09"/><path class="ko i" d="M25.47 30.3 L32.19 30.3"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16.23 17.91 L22.32 24 L16.23 30.09" fill="none" stroke="#fff"/><path d="M25.47 30.3 L32.19 30.3" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "typing", delay: 150}],
};

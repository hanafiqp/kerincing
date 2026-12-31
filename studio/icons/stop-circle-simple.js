// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "stop-circle-simple",
  label: "Stop circle simple",
  group: "Basic circles",
  story: "Button swells, block thuds",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "stop-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "press", depth: 1.8, sfx: "halt", delay: 150}],
};

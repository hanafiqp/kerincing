// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trend-down-circle-simple",
  label: "Trend down circle simple",
  group: "Signs on a circle",
  story: "Button swells, line drops",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "trend-down-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.19 18.79 L21.58 24.56 L25.3 21.02 L31.44 28.84 M26.05 29.39 L31.81 29.39 L31.81 23.63"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.19 18.79 L21.58 24.56 L25.3 21.02 L31.44 28.84"/><path class="ko i" d="M26.05 29.39 L31.81 29.39 L31.81 23.63"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M16.19 18.79 L21.58 24.56 L25.3 21.02 L31.44 28.84" fill="none" stroke="#fff"/><path d="M26.05 29.39 L31.81 29.39 L31.81 23.63" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [3, 3], hold: 70, sfx: "fall", delay: 150}],
};

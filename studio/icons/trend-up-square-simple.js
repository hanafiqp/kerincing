// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trend-up-square-simple",
  label: "Trend up square simple",
  group: "Signs on a square",
  story: "Button presses, line climbs",
  color: "#2FC274",
  body: "ui",
  size: 1.2,
  simple: "trend-up-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M16.19 29.21 L21.58 23.44 L25.3 26.98 L31.44 19.16 M26.05 18.61 L31.81 18.61 L31.81 24.37"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M16.19 29.21 L21.58 23.44 L25.3 26.98 L31.44 19.16"/><path class="ko i" d="M26.05 18.61 L31.81 18.61 L31.81 24.37"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M16.19 29.21 L21.58 23.44 L25.3 26.98 L31.44 19.16" fill="none" stroke="#fff"/><path d="M26.05 18.61 L31.81 18.61 L31.81 24.37" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [3, -3], hold: 70, sfx: "rise", delay: 150}],
};

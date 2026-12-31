// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-square-simple",
  label: "Cursor square simple",
  group: "Signs on a square",
  story: "Button presses, pointer taps",
  color: "#5B7CFF",
  body: "ui",
  size: 1.2,
  simple: "cursor-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M17.82 17.77 Q17.3 16.19 18.87 16.8 L30.44 21.4 Q31.81 21.95 30.53 22.7 L26.16 25.21 Q25.67 25.49 25.43 25.99 L23.18 30.47 Q22.51 31.81 22.05 30.4 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [-3, -3], hold: 70, sfx: "key", delay: 150}],
};

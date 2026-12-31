// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-minus-square-simple",
  label: "Plus minus square simple",
  group: "Signs on a square",
  story: "Button presses, plus and minus trade places",
  color: "#9B6BFF",
  body: "ui",
  size: 1.2,
  simple: "plus-minus-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M24 15.63 L24 26.05 M18.79 20.84 L29.21 20.84 M18.79 31.07 L29.21 31.07"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M24 15.63 L24 26.05"/><path class="ko i" d="M18.79 20.84 L29.21 20.84"/><path class="ko i" d="M18.79 31.07 L29.21 31.07"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M24 15.63 L24 26.05" fill="none" stroke="#fff"/><path d="M18.79 20.84 L29.21 20.84" fill="none" stroke="#fff"/><path d="M18.79 31.07 L29.21 31.07" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "updown", delay: 150}],
};

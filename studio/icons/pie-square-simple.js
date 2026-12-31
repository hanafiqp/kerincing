// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pie-square-simple",
  label: "Pie square simple",
  group: "Signs on a square",
  story: "Button presses, pie turns round",
  color: "#FF6FA5",
  body: "ui",
  size: 1.2,
  simple: "pie-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/><path class="s ac" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/><path class="ko i" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF6FA5" stroke="#FF6FA5"/><g data-part="mark"><path d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z" fill="none" stroke="#fff"/><path d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 400, sfx: "round", delay: 150}],
};

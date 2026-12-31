// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "not-equal-square-simple",
  label: "Not equal square simple",
  group: "Signs on a square",
  story: "Button presses, bars clash",
  color: "#FF5263",
  body: "ui",
  size: 1.2,
  simple: "not-equal-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M17.12 20.84 L30.88 20.84 M17.12 27.16 L30.88 27.16 M27.16 16.19 L20.84 31.81"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M17.12 20.84 L30.88 20.84"/><path class="ko i" d="M17.12 27.16 L30.88 27.16"/><path class="ko i" d="M27.16 16.19 L20.84 31.81"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M17.12 20.84 L30.88 20.84" fill="none" stroke="#fff"/><path d="M17.12 27.16 L30.88 27.16" fill="none" stroke="#fff"/><path d="M27.16 16.19 L20.84 31.81" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "clash", delay: 150}],
};

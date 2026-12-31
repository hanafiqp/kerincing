// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "x-square-simple",
  label: "X square simple",
  group: "Basics",
  story: "Button swells, x shakes no",
  color: "#FF5263",
  body: "ui",
  size: 1.2,
  simple: "x-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M17.04 17.04 L30.96 30.96 M30.96 17.04 L17.04 30.96"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M17.04 17.04 L30.96 30.96"/><path class="ko i" d="M30.96 17.04 L17.04 30.96"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M17.04 17.04 L30.96 30.96" fill="none" stroke="#fff"/><path d="M30.96 17.04 L17.04 30.96" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};

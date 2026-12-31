// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-square-simple",
  label: "Plus square simple",
  group: "Basics",
  story: "Button swells, plus spins in",
  color: "#5B7CFF",
  body: "ui",
  size: 1.2,
  simple: "plus-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M14.64 24 L33.36 24 M24 14.64 L24 33.36"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M14.64 24 L33.36 24"/><path class="ko i" d="M24 14.64 L24 33.36"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M14.64 24 L33.36 24" fill="none" stroke="#fff"/><path d="M24 14.64 L24 33.36" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-circle-simple",
  label: "Plus circle simple",
  group: "Alerts & status",
  story: "Button swells, plus spins in",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "plus-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M14.17 24 L33.83 24 M24 14.17 L24 33.83"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M14.17 24 L33.83 24"/><path class="ko i" d="M24 14.17 L24 33.83"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M14.17 24 L33.83 24" fill="none" stroke="#fff"/><path d="M24 14.17 L24 33.83" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 520, sfx: "add", delay: 150}],
};

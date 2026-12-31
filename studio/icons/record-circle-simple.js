// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "record-circle-simple",
  label: "Record circle simple",
  group: "Basic circles",
  story: "Button swells, dot pulses",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "record-circle",
  line: `<g data-part="face1"><path class="s" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><g data-part="mark"><circle class="pt" cx="24" cy="24" r="6.5"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z"/><g data-part="mark"><circle class="ko pt" cx="24" cy="24" r="6.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M42 24 A18 18 0 0 1 24 42 A18 18 0 0 1 6 24 A18 18 0 0 1 24 6 A18 18 0 0 1 42 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><circle cx="24" cy="24" r="6.5" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 200, sfx: "rec", delay: 150}],
};

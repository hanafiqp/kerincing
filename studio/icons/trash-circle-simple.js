// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-circle-simple",
  label: "Trash circle simple",
  group: "Basic circles",
  story: "Button swells, lid rattles",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "trash-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z"/><path class="s ac" d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z"/><path class="ko i" d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z" fill="none" stroke="#fff"/><path d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 8, cycles: 3, tone: "none", style: "rattle", sfx: "crunch", delay: 150}],
};

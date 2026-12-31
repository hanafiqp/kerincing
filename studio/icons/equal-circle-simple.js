// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "equal-circle-simple",
  label: "Equal circle simple",
  group: "Basic circles",
  story: "Button swells, bars line up",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "equal-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.44 20.22 L31.56 20.22 M16.44 27.78 L31.56 27.78"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.44 20.22 L31.56 20.22"/><path class="ko i" d="M16.44 27.78 L31.56 27.78"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M16.44 20.22 L31.56 20.22" fill="none" stroke="#fff"/><path d="M16.44 27.78 L31.56 27.78" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "same", delay: 150}],
};

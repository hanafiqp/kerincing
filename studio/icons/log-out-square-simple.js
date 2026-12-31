// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "log-out-square-simple",
  label: "Log out square simple",
  group: "Signs on a square",
  story: "Button presses, arrow goes out",
  color: "#FF5263",
  body: "ui",
  size: 1.2,
  simple: "log-out-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M22.14 24 L31.81 24 M27.72 19.72 L32 24 L27.72 28.28 M21.21 16.56 L16.56 16.56 L16.56 31.44 L21.21 31.44"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M22.14 24 L31.81 24"/><path class="ko i" d="M27.72 19.72 L32 24 L27.72 28.28"/><path class="ko i" d="M21.21 16.56 L16.56 16.56 L16.56 31.44 L21.21 31.44"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M22.14 24 L31.81 24" fill="none" stroke="#fff"/><path d="M27.72 19.72 L32 24 L27.72 28.28" fill="none" stroke="#fff"/><path d="M21.21 16.56 L16.56 16.56 L16.56 31.44 L21.21 31.44" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "depart", delay: 150}],
};

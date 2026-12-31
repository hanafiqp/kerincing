// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "send-square-simple",
  label: "Send square simple",
  group: "Signs on a square",
  story: "Button presses, plane flies off",
  color: "#3F9BFF",
  body: "ui",
  size: 1.2,
  simple: "send-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M31.51 16.23 Q32.56 15.82 32.15 16.86 L26.34 31.35 Q25.86 32.56 25.32 31.37 L22.94 26.18 Q22.7 25.67 22.18 25.45 L16.63 23.03 Q15.44 22.51 16.65 22.03 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [4, -4], hold: 70, sfx: "sent", delay: 150}],
};

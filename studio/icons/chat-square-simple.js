// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chat-square-simple",
  label: "Chat square simple",
  group: "Signs on a square",
  story: "Button presses, bubble pops",
  color: "#9B6BFF",
  body: "ui",
  size: 1.2,
  simple: "chat-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#9B6BFF" stroke="#9B6BFF"/><g data-part="mark"><path d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "pop", delay: 150}],
};

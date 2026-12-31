// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sigma-square-simple",
  label: "Sigma square simple",
  group: "Signs on a square",
  story: "Button presses, sum adds up",
  color: "#FF8F4A",
  body: "ui",
  size: 1.2,
  simple: "sigma-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M29.58 16.75 L18.61 16.75 L25.12 24 L18.61 31.25 L29.58 31.25"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M29.58 16.75 L18.61 16.75 L25.12 24 L18.61 31.25 L29.58 31.25"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M29.58 16.75 L18.61 16.75 L25.12 24 L18.61 31.25 L29.58 31.25" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "greek", delay: 150}],
};

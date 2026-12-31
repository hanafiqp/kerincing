// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rewind-square-simple",
  label: "Rewind square simple",
  group: "Signs on a square",
  story: "Button presses, rushes back",
  color: "#FF8F4A",
  body: "ui",
  size: 1.2,
  simple: "rewind-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/><path class="s ac" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/><path class="ko i" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z" fill="none" stroke="#fff"/><path d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "external-square-simple",
  label: "External square simple",
  group: "Signs on a square",
  story: "Button presses, arrow leaves the box",
  color: "#3F9BFF",
  body: "ui",
  size: 1.2,
  simple: "external-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path d="M25.49 16.56 L31.44 16.56 L31.44 22.51 M31.07 16.93 L23.63 24.37 M21.4 17.86 L16.93 17.86 L16.93 31.25 L30.32 31.25 L30.32 26.79"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M25.49 16.56 L31.44 16.56 L31.44 22.51"/><path class="ko i" d="M31.07 16.93 L23.63 24.37"/><path class="ko i" d="M21.4 17.86 L16.93 17.86 L16.93 31.25 L30.32 31.25 L30.32 26.79"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M25.49 16.56 L31.44 16.56 L31.44 22.51" fill="none" stroke="#fff"/><path d="M31.07 16.93 L23.63 24.37" fill="none" stroke="#fff"/><path d="M21.4 17.86 L16.93 17.86 L16.93 31.25 L30.32 31.25 L30.32 26.79" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [3, -3], hold: 70, sfx: "depart", delay: 150}],
};

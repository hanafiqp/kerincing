// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sliders-square-simple",
  label: "Sliders square simple",
  group: "Signs on a square",
  story: "Button presses, knobs slide",
  color: "#16B8C4",
  body: "ui",
  size: 1.2,
  simple: "sliders-square",
  line: `<g data-part="face1"><path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="s ac" d="M29.74 20.09 A2.76 2.76 0 0 1 26.98 22.85 A2.76 2.76 0 0 1 24.22 20.09 A2.76 2.76 0 0 1 26.98 17.33 A2.76 2.76 0 0 1 29.74 20.09 Z"/><path class="s ac" d="M23.78 27.91 A2.76 2.76 0 0 1 21.02 30.67 A2.76 2.76 0 0 1 18.26 27.91 A2.76 2.76 0 0 1 21.02 25.15 A2.76 2.76 0 0 1 23.78 27.91 Z"/><path d="M16.37 20.09 L31.63 20.09 M16.37 27.91 L31.63 27.91"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/><g data-part="mark"><path class="ko i" d="M16.37 20.09 L31.63 20.09"/><path class="ko i" d="M16.37 27.91 L31.63 27.91"/><path class="ko i" d="M29.74 20.09 A2.76 2.76 0 0 1 26.98 22.85 A2.76 2.76 0 0 1 24.22 20.09 A2.76 2.76 0 0 1 26.98 17.33 A2.76 2.76 0 0 1 29.74 20.09 Z"/><path class="ko i" d="M23.78 27.91 A2.76 2.76 0 0 1 21.02 30.67 A2.76 2.76 0 0 1 18.26 27.91 A2.76 2.76 0 0 1 21.02 25.15 A2.76 2.76 0 0 1 23.78 27.91 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M16.37 20.09 L31.63 20.09" fill="none" stroke="#fff"/><path d="M16.37 27.91 L31.63 27.91" fill="none" stroke="#fff"/><path d="M29.74 20.09 A2.76 2.76 0 0 1 26.98 22.85 A2.76 2.76 0 0 1 24.22 20.09 A2.76 2.76 0 0 1 26.98 17.33 A2.76 2.76 0 0 1 29.74 20.09 Z" fill="none" stroke="#fff"/><path d="M23.78 27.91 A2.76 2.76 0 0 1 21.02 30.67 A2.76 2.76 0 0 1 18.26 27.91 A2.76 2.76 0 0 1 21.02 25.15 A2.76 2.76 0 0 1 23.78 27.91 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "press", part: "face1", depth: 2, sfx: "none"}, {part: "mark", verb: "slide", by: [3, 0], hold: 70, sfx: "tune", delay: 150}],
};

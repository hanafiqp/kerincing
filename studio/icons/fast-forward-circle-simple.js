// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fast-forward-circle-simple",
  label: "Fast forward circle simple",
  group: "Signs on a circle",
  story: "Button swells, rushes ahead",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "fast-forward-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/><path class="s ac" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/><path class="ko i" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z" fill="none" stroke="#fff"/><path d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150}],
};

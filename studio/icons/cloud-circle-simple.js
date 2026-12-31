// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-circle-simple",
  label: "Cloud circle simple",
  group: "Things on a circle",
  story: "Button swells, cloud drifts",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "cloud-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M19.35 30.32 A4.09 4.09 0 0 1 18.98 22.16 A5.58 5.58 0 0 1 30.14 22.25 A4.09 4.09 0 0 1 29.21 30.32 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M19.35 30.32 A4.09 4.09 0 0 1 18.98 22.16 A5.58 5.58 0 0 1 30.14 22.25 A4.09 4.09 0 0 1 29.21 30.32 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M19.35 30.32 A4.09 4.09 0 0 1 18.98 22.16 A5.58 5.58 0 0 1 30.14 22.25 A4.09 4.09 0 0 1 29.21 30.32 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "wind", delay: 150}],
};

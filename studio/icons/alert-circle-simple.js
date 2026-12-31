// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "alert-circle-simple",
  label: "Alert simple",
  group: "Alerts & status",
  story: "Button swells, warning wobbles",
  color: "#FF8A3D",
  body: "ui",
  size: 1,
  simple: "alert-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 13.42 L24 25.76"/><circle class="pt" cx="24" cy="34.08" r="2.4"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 13.42 L24 25.76"/><circle class="ko pt" cx="24" cy="34.08" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8A3D" stroke="#FF8A3D"/><g data-part="mark"><path d="M24 13.42 L24 25.76" fill="none" stroke="#fff"/><circle cx="24" cy="34.08" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "ring", part: "mark", pivot: [24, 36.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};

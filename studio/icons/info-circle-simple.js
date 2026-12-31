// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "info-circle-simple",
  label: "Info simple",
  group: "Alerts & status",
  story: "Button swells, i hops",
  color: "#4C8DFF",
  body: "ui",
  size: 1,
  simple: "info-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 22.49 L24 34.58"/><circle class="pt" cx="24" cy="13.92" r="2.4"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 22.49 L24 34.58"/><circle class="ko pt" cx="24" cy="13.92" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="mark"><path d="M24 22.49 L24 34.58" fill="none" stroke="#fff"/><circle cx="24" cy="13.92" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "pop", part: "mark", scale: 1.2, sfx: "ping", delay: 150}],
};

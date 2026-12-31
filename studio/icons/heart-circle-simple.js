// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-circle-simple",
  label: "Heart circle simple",
  group: "Basic circles",
  story: "Button swells, heart beats",
  color: "#FF5C93",
  body: "ui",
  size: 1,
  simple: "heart-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5C93" stroke="#FF5C93"/><g data-part="mark"><path d="M24 34.96 C18.02 30.74 11.68 25.81 11.68 20.18 C11.68 12.78 20.83 11.38 24 18.06 C27.17 11.38 36.32 12.78 36.32 20.18 C36.32 25.81 29.98 30.74 24 34.96 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};

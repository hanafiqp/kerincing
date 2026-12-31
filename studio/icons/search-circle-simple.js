// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-circle-simple",
  label: "Search circle simple",
  group: "Basic circles",
  story: "Button swells, lens looks round",
  color: "#46C8FF",
  body: "ui",
  size: 1,
  simple: "search-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M30.4 22.08 A8.32 8.32 0 0 1 22.08 30.4 A8.32 8.32 0 0 1 13.76 22.08 A8.32 8.32 0 0 1 22.08 13.76 A8.32 8.32 0 0 1 30.4 22.08 Z"/><path d="M28.07 28.07 L34.56 34.56"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M28.07 28.07 L34.56 34.56"/><path class="ko i" d="M30.4 22.08 A8.32 8.32 0 0 1 22.08 30.4 A8.32 8.32 0 0 1 13.76 22.08 A8.32 8.32 0 0 1 22.08 13.76 A8.32 8.32 0 0 1 30.4 22.08 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#46C8FF" stroke="#46C8FF"/><g data-part="mark"><path d="M28.07 28.07 L34.56 34.56" fill="none" stroke="#fff"/><path d="M30.4 22.08 A8.32 8.32 0 0 1 22.08 30.4 A8.32 8.32 0 0 1 13.76 22.08 A8.32 8.32 0 0 1 22.08 13.76 A8.32 8.32 0 0 1 30.4 22.08 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150}],
};

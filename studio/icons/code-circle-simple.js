// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "code-circle-simple",
  label: "Code circle simple",
  group: "Basic circles",
  story: "Button swells, brackets type",
  color: "#B98CFF",
  body: "ui",
  size: 1,
  simple: "code-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M19.21 16.69 L12.16 24 L19.21 31.31 M28.79 16.69 L35.84 24 L28.79 31.31"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M19.21 16.69 L12.16 24 L19.21 31.31"/><path class="ko i" d="M28.79 16.69 L35.84 24 L28.79 31.31"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#B98CFF" stroke="#B98CFF"/><g data-part="mark"><path d="M19.21 16.69 L12.16 24 L19.21 31.31" fill="none" stroke="#fff"/><path d="M28.79 16.69 L35.84 24 L28.79 31.31" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};

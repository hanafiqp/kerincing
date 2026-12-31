// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bolt-circle-simple",
  label: "Bolt circle simple",
  group: "Basic circles",
  story: "Button swells, bolt zaps",
  color: "#FFAE1F",
  body: "ui",
  size: 1,
  simple: "bolt-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FFAE1F" stroke="#FFAE1F"/><g data-part="mark"><path d="M27.52 11.68 L15.2 26.46 H22.94 L20.48 36.32 L32.8 21.18 H25.41 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150}],
};

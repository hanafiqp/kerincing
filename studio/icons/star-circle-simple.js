// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-circle-simple",
  label: "Star circle simple",
  group: "Basic circles",
  story: "Button swells, star twirls",
  color: "#FFAE1F",
  body: "ui",
  size: 1,
  simple: "star-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FFAE1F" stroke="#FFAE1F"/><g data-part="mark"><path d="M24 11.7 L27.79 19.38 L36.27 20.61 L30.13 26.59 L31.58 35.04 L24 31.05 L16.42 35.04 L17.87 26.59 L11.73 20.61 L20.21 19.38 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "spin", part: "mark", pivot: [24, 24.6], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};

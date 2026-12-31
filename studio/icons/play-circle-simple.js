// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "play-circle-simple",
  label: "Play circle simple",
  group: "Basic circles",
  story: "Button swells, play pops",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "play-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150}],
};

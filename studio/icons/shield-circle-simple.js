// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-circle-simple",
  label: "Shield circle simple",
  group: "Things on a circle",
  story: "Button swells, shield holds",
  color: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "shield-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150}],
};

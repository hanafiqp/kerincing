// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-circle-simple",
  label: "Book circle simple",
  group: "Things on a circle",
  story: "Button swells, pages turn",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "book-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z"/><path d="M24 21.21 L24 28.09"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z"/><path class="ko i" d="M24 21.21 L24 28.09"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M24 18.61 C21.77 16.93 18.42 16.56 15.44 17.12 V29.58 C18.42 29.02 21.77 29.39 24 31.25 C26.23 29.39 29.58 29.02 32.56 29.58 V17.12 C29.58 16.56 26.23 16.93 24 18.61 Z" fill="none" stroke="#fff"/><path d="M24 21.21 L24 28.09" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 8, cycles: 2, tone: "none", sfx: "rustle", delay: 150}],
};

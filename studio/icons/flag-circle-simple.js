// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-circle-simple",
  label: "Flag circle simple",
  group: "Basic circles",
  story: "Button swells, flag waves",
  color: "#FF5263",
  body: "ui",
  size: 1,
  simple: "flag-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z"/><path d="M17.49 15.18 L17.49 33.24"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z"/><path class="ko i" d="M17.49 15.18 L17.49 33.24"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF5263" stroke="#FF5263"/><g data-part="mark"><path d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z" fill="none" stroke="#fff"/><path d="M17.49 15.18 L17.49 33.24" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150}],
};

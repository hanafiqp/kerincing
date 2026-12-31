// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pi-circle-simple",
  label: "Pi circle simple",
  group: "Signs on a circle",
  story: "Button swells, pi hums",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "pi-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.75 18.05 L31.25 18.05 M20.65 18.05 L19.91 31.07 M27.16 18.05 L27.16 28.84 L29.39 31.07"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.75 18.05 L31.25 18.05"/><path class="ko i" d="M20.65 18.05 L19.91 31.07"/><path class="ko i" d="M27.16 18.05 L27.16 28.84 L29.39 31.07"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M16.75 18.05 L31.25 18.05" fill="none" stroke="#fff"/><path d="M20.65 18.05 L19.91 31.07" fill="none" stroke="#fff"/><path d="M27.16 18.05 L27.16 28.84 L29.39 31.07" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "greek", delay: 150}],
};

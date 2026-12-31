// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-circle-simple",
  label: "Copy circle simple",
  group: "Signs on a circle",
  story: "Button swells, sheet slides off",
  color: "#3F9BFF",
  body: "ui",
  size: 1,
  simple: "copy-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/><path d="M17.12 26.42 L17.12 17.12 L26.42 17.12"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z"/><path class="ko i" d="M17.12 26.42 L17.12 17.12 L26.42 17.12"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="mark"><path d="M22.88 20.47 H29.58 A2.42 2.42 0 0 1 32 22.88 V29.58 A2.42 2.42 0 0 1 29.58 32 H22.88 A2.42 2.42 0 0 1 20.47 29.58 V22.88 A2.42 2.42 0 0 1 22.88 20.47 Z" fill="none" stroke="#fff"/><path d="M17.12 26.42 L17.12 17.12 L26.42 17.12" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [3, 3], hold: 70, sfx: "add", delay: 150}],
};

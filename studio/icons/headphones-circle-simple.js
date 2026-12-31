// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-circle-simple",
  label: "Headphones circle simple",
  group: "Signs on a circle",
  story: "Button swells, beat nods",
  color: "#FF6FA5",
  body: "ui",
  size: 1,
  simple: "headphones-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M17.12 24.56 H17.86 A1.86 1.86 0 0 1 19.72 26.42 V30.51 A1.86 1.86 0 0 1 17.86 32.37 H17.12 A1.86 1.86 0 0 1 15.26 30.51 V26.42 A1.86 1.86 0 0 1 17.12 24.56 Z"/><path class="s ac" d="M30.14 24.56 H30.88 A1.86 1.86 0 0 1 32.74 26.42 V30.51 A1.86 1.86 0 0 1 30.88 32.37 H30.14 A1.86 1.86 0 0 1 28.28 30.51 V26.42 A1.86 1.86 0 0 1 30.14 24.56 Z"/><path d="M17.3 25.12 L17.47 23.63 L17.97 22.21 L18.76 20.94 L19.83 19.88 L21.09 19.08 L22.51 18.59 L24 18.42 L25.49 18.59 L26.91 19.08 L28.17 19.88 L29.24 20.94 L30.03 22.21 L30.53 23.63 L30.7 25.12"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M17.12 24.56 H17.86 A1.86 1.86 0 0 1 19.72 26.42 V30.51 A1.86 1.86 0 0 1 17.86 32.37 H17.12 A1.86 1.86 0 0 1 15.26 30.51 V26.42 A1.86 1.86 0 0 1 17.12 24.56 Z"/><path class="ko i" d="M30.14 24.56 H30.88 A1.86 1.86 0 0 1 32.74 26.42 V30.51 A1.86 1.86 0 0 1 30.88 32.37 H30.14 A1.86 1.86 0 0 1 28.28 30.51 V26.42 A1.86 1.86 0 0 1 30.14 24.56 Z"/><path class="ko i" d="M17.3 25.12 L17.47 23.63 L17.97 22.21 L18.76 20.94 L19.83 19.88 L21.09 19.08 L22.51 18.59 L24 18.42 L25.49 18.59 L26.91 19.08 L28.17 19.88 L29.24 20.94 L30.03 22.21 L30.53 23.63 L30.7 25.12"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF6FA5" stroke="#FF6FA5"/><g data-part="mark"><path d="M17.12 24.56 H17.86 A1.86 1.86 0 0 1 19.72 26.42 V30.51 A1.86 1.86 0 0 1 17.86 32.37 H17.12 A1.86 1.86 0 0 1 15.26 30.51 V26.42 A1.86 1.86 0 0 1 17.12 24.56 Z" fill="none" stroke="#fff"/><path d="M30.14 24.56 H30.88 A1.86 1.86 0 0 1 32.74 26.42 V30.51 A1.86 1.86 0 0 1 30.88 32.37 H30.14 A1.86 1.86 0 0 1 28.28 30.51 V26.42 A1.86 1.86 0 0 1 30.14 24.56 Z" fill="none" stroke="#fff"/><path d="M17.3 25.12 L17.47 23.63 L17.97 22.21 L18.76 20.94 L19.83 19.88 L21.09 19.08 L22.51 18.59 L24 18.42 L25.49 18.59 L26.91 19.08 L28.17 19.88 L29.24 20.94 L30.03 22.21 L30.53 23.63 L30.7 25.12" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "music", delay: 150}],
};

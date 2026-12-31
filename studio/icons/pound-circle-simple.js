// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pound-circle-simple",
  label: "Pound circle simple",
  group: "Basic circles",
  story: "Button swells, pound chimes",
  color: "#FF6FA5",
  body: "ui",
  size: 1,
  simple: "pound-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M29.93 18.81 L29.23 17.32 L28.04 16.17 L26.52 15.51 L24.87 15.43 L23.29 15.94 L22 16.96 L21.15 18.38 L20.85 20.01 L20.85 27.15 L18.33 32.19 L30.3 32.19 M17.49 25.47 L26.73 25.47"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M29.93 18.81 L29.23 17.32 L28.04 16.17 L26.52 15.51 L24.87 15.43 L23.29 15.94 L22 16.96 L21.15 18.38 L20.85 20.01 L20.85 27.15 L18.33 32.19 L30.3 32.19"/><path class="ko i" d="M17.49 25.47 L26.73 25.47"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF6FA5" stroke="#FF6FA5"/><g data-part="mark"><path d="M29.93 18.81 L29.23 17.32 L28.04 16.17 L26.52 15.51 L24.87 15.43 L23.29 15.94 L22 16.96 L21.15 18.38 L20.85 20.01 L20.85 27.15 L18.33 32.19 L30.3 32.19" fill="none" stroke="#fff"/><path d="M17.49 25.47 L26.73 25.47" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 2, tone: "none", sfx: "coin", delay: 150, sfxAt: 0}],
};

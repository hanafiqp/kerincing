// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-circle-simple",
  label: "Mic circle simple",
  group: "Signs on a circle",
  story: "Button swells, mic taps",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "mic-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M24 15.26 H24 A3.16 3.16 0 0 1 27.16 18.42 V23.07 A3.16 3.16 0 0 1 24 26.23 H24 A3.16 3.16 0 0 1 20.84 23.07 V18.42 A3.16 3.16 0 0 1 24 15.26 Z"/><path d="M29.96 24.74 L29.36 26.25 L28.39 27.55 L27.11 28.55 L25.61 29.18 L24 29.39 L22.39 29.18 L20.89 28.55 L19.61 27.55 L18.64 26.25 L18.04 24.74 M24 29.77 L24 32.37"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 15.26 H24 A3.16 3.16 0 0 1 27.16 18.42 V23.07 A3.16 3.16 0 0 1 24 26.23 H24 A3.16 3.16 0 0 1 20.84 23.07 V18.42 A3.16 3.16 0 0 1 24 15.26 Z"/><path class="ko i" d="M29.96 24.74 L29.36 26.25 L28.39 27.55 L27.11 28.55 L25.61 29.18 L24 29.39 L22.39 29.18 L20.89 28.55 L19.61 27.55 L18.64 26.25 L18.04 24.74"/><path class="ko i" d="M24 29.77 L24 32.37"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M24 15.26 H24 A3.16 3.16 0 0 1 27.16 18.42 V23.07 A3.16 3.16 0 0 1 24 26.23 H24 A3.16 3.16 0 0 1 20.84 23.07 V18.42 A3.16 3.16 0 0 1 24 15.26 Z" fill="none" stroke="#fff"/><path d="M29.96 24.74 L29.36 26.25 L28.39 27.55 L27.11 28.55 L25.61 29.18 L24 29.39 L22.39 29.18 L20.89 28.55 L19.61 27.55 L18.64 26.25 L18.04 24.74" fill="none" stroke="#fff"/><path d="M24 29.77 L24 32.37" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "press", depth: 1.8, sfx: "pop", delay: 150}],
};

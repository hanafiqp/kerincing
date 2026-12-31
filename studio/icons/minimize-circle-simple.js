// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "minimize-circle-simple",
  label: "Minimize circle simple",
  group: "Basic circles",
  story: "Button swells, corners tuck in",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "minimize-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M26.31 15.81 L26.31 21.69 L32.19 21.69 M21.69 32.19 L21.69 26.31 L15.81 26.31 M26.52 21.48 L32.19 15.81 M21.48 26.52 L15.81 32.19"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M26.31 15.81 L26.31 21.69 L32.19 21.69"/><path class="ko i" d="M21.69 32.19 L21.69 26.31 L15.81 26.31"/><path class="ko i" d="M26.52 21.48 L32.19 15.81"/><path class="ko i" d="M21.48 26.52 L15.81 32.19"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M26.31 15.81 L26.31 21.69 L32.19 21.69" fill="none" stroke="#fff"/><path d="M21.69 32.19 L21.69 26.31 L15.81 26.31" fill="none" stroke="#fff"/><path d="M26.52 21.48 L32.19 15.81" fill="none" stroke="#fff"/><path d="M21.48 26.52 L15.81 32.19" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "pop", scale: 0.84, sfx: "shrink", delay: 150}],
};

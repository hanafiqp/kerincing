// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "asterisk-circle-simple",
  label: "Asterisk circle simple",
  group: "Basic circles",
  story: "Button swells, star twirls",
  color: "#FF6FA5",
  body: "ui",
  size: 1,
  simple: "asterisk-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 15.6 L24 32.4 M31.27 19.8 L16.73 28.2 M31.27 28.2 L16.73 19.8"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 15.6 L24 32.4"/><path class="ko i" d="M31.27 19.8 L16.73 28.2"/><path class="ko i" d="M31.27 28.2 L16.73 19.8"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF6FA5" stroke="#FF6FA5"/><g data-part="mark"><path d="M24 15.6 L24 32.4" fill="none" stroke="#fff"/><path d="M31.27 19.8 L16.73 28.2" fill="none" stroke="#fff"/><path d="M31.27 28.2 L16.73 19.8" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 620, sfx: "twirl", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "refresh-circle-simple",
  label: "Refresh circle simple",
  group: "Basic circles",
  story: "Button swells, arrows turn",
  color: "#16C1C8",
  body: "ui",
  size: 1,
  simple: "refresh-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.11 21.13 A8.4 8.4 0 0 1 32.38 24.59 M35.96 19.17 L32.38 24.59 L27.9 21.75 M31.89 26.87 A8.4 8.4 0 0 1 15.62 23.41 M12.04 28.83 L15.62 23.41 L20.1 26.25"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.11 21.13 A8.4 8.4 0 0 1 32.38 24.59"/><path class="ko i" d="M35.96 19.17 L32.38 24.59 L27.9 21.75"/><path class="ko i" d="M31.89 26.87 A8.4 8.4 0 0 1 15.62 23.41"/><path class="ko i" d="M12.04 28.83 L15.62 23.41 L20.1 26.25"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16C1C8" stroke="#16C1C8"/><g data-part="mark"><path d="M16.11 21.13 A8.4 8.4 0 0 1 32.38 24.59" fill="none" stroke="#fff"/><path d="M35.96 19.17 L32.38 24.59 L27.9 21.75" fill="none" stroke="#fff"/><path d="M31.89 26.87 A8.4 8.4 0 0 1 15.62 23.41" fill="none" stroke="#fff"/><path d="M12.04 28.83 L15.62 23.41 L20.1 26.25" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};

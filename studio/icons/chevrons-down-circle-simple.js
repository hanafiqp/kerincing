// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-down-circle-simple",
  label: "Chevrons down circle simple",
  group: "Basic circles",
  story: "Button swells, chevrons skip twice",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "chevrons-down-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M31.35 24.21 L24 31.35 L16.65 24.21 M31.35 15.18 L24 22.32 L16.65 15.18"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M31.35 24.21 L24 31.35 L16.65 24.21"/><path class="ko i" d="M31.35 15.18 L24 22.32 L16.65 15.18"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M31.35 24.21 L24 31.35 L16.65 24.21" fill="none" stroke="#fff"/><path d="M31.35 15.18 L24 22.32 L16.65 15.18" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, 4], hold: 70, beats: 2, sfx: "leapdown", delay: 150}],
};

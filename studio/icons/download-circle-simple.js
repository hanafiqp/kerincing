// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "download-circle-simple",
  label: "Download circle simple",
  group: "Basic circles",
  story: "Button swells, arrow lands in the tray",
  color: "#2FC274",
  body: "ui",
  size: 1,
  simple: "download-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 14.76 L24 26.94 M18.33 21.9 L24 27.36 L29.67 21.9 M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 14.76 L24 26.94"/><path class="ko i" d="M18.33 21.9 L24 27.36 L29.67 21.9"/><path class="ko i" d="M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#2FC274" stroke="#2FC274"/><g data-part="mark"><path d="M24 14.76 L24 26.94" fill="none" stroke="#fff"/><path d="M18.33 21.9 L24 27.36 L29.67 21.9" fill="none" stroke="#fff"/><path d="M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "drop", delay: 150}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "upload-circle-simple",
  label: "Upload circle simple",
  group: "Basic circles",
  story: "Button swells, arrow leaves the tray",
  color: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "upload-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M24 27.36 L24 15.18 M18.33 20.22 L24 14.76 L29.67 20.22 M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M24 27.36 L24 15.18"/><path class="ko i" d="M18.33 20.22 L24 14.76 L29.67 20.22"/><path class="ko i" d="M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M24 27.36 L24 15.18" fill="none" stroke="#fff"/><path d="M18.33 20.22 L24 14.76 L29.67 20.22" fill="none" stroke="#fff"/><path d="M15.6 27.99 L15.6 32.61 L32.4 32.61 L32.4 27.99" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "sent", delay: 150}],
};

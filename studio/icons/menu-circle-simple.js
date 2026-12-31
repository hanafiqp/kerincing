// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "menu-circle-simple",
  label: "Menu circle simple",
  group: "Basic circles",
  story: "Button swells, lines slide",
  color: "#5B7CFF",
  body: "ui",
  size: 1,
  simple: "menu-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M16.23 17.7 L31.77 17.7 M16.23 24 L31.77 24 M16.23 30.3 L31.77 30.3"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M16.23 17.7 L31.77 17.7"/><path class="ko i" d="M16.23 24 L31.77 24"/><path class="ko i" d="M16.23 30.3 L31.77 30.3"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#5B7CFF" stroke="#5B7CFF"/><g data-part="mark"><path d="M16.23 17.7 L31.77 17.7" fill="none" stroke="#fff"/><path d="M16.23 24 L31.77 24" fill="none" stroke="#fff"/><path d="M16.23 30.3 L31.77 30.3" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150}],
};

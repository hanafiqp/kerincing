// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-high-simple",
  label: "Battery high simple",
  group: "Basic devices",
  story: "Nearly full",
  color: "#84CC16",
  body: "plastic",
  size: 0.7,
  simple: "battery-high",
  line: `<g data-part="case"><path class="s" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path d="M44.5 21 V27"/></g><g data-part="level"><path d="M13.2 21 V27 M21.7 21 V27 M30.2 21 V27"/></g>`,
  glyph: `<g data-part="case"><path class="b" d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/><path class="i" d="M44.5 21 V27"/></g><g data-part="level"><path class="ko i" d="M13.2 21 V27"/><path class="ko i" d="M21.7 21 V27"/><path class="ko i" d="M30.2 21 V27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="case"><path d="M9 13 H34.5 A5 5 0 0 1 39.5 18 V30 A5 5 0 0 1 34.5 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16" stroke="#84CC16"/><path d="M44.5 21 V27" fill="none" stroke="#84CC16"/></g><g data-part="level"><path d="M13.2 21 V27" fill="none" stroke="#fff"/><path d="M21.7 21 V27" fill="none" stroke="#fff"/><path d="M30.2 21 V27" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {case: null, level: null},
  motion: [{verb: "press", part: "case", depth: 1.4, sfx: "none"}, {verb: "pop", part: "level", scale: 1.12, origin: "0% 50%", delay: 90, sfx: "level"}],
};

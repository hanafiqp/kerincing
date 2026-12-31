// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-from-dot-simple",
  label: "Arrow up from dot simple",
  group: "Basic arrows",
  story: "Arrow shoots up from the dot",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-up-from-dot",
  line: `<g data-part="dot"><path class="s" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/></g><g data-part="arrow"><path d="M24 31 L24 5.6 M36.48 18.08 L24 5.6 L11.52 18.08"/></g>`,
  glyph: `<g data-part="dot"><path class="b" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/></g><g data-part="arrow"><path class="i" d="M24 31 L24 5.6"/><path class="i" d="M36.48 18.08 L24 5.6 L11.52 18.08"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dot"><path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g><g data-part="arrow"><path d="M24 31 L24 5.6" fill="none" stroke="#3CCB6C"/><path d="M36.48 18.08 L24 5.6 L11.52 18.08" fill="none" stroke="#3CCB6C"/></g></g></svg>`,
  parts: {dot: null, arrow: null},
  motion: [{verb: "pop", part: "dot", scale: 1.25, tone: "pop", sfx: "depart"}, {verb: "slide", part: "arrow", by: [0, -3], hold: 140, sfx: "none", delay: 120}],
};

// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-to-dot-simple",
  label: "Arrow down to dot simple",
  group: "Basic arrows",
  story: "Arrow drops onto the dot",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrow-down-to-dot",
  line: `<g data-part="dot"><path class="s" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/></g><g data-part="arrow"><path d="M24 5 L24 29.4 M11.52 16.92 L24 29.4 L36.48 16.92"/></g>`,
  glyph: `<g data-part="dot"><path class="b" d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z"/></g><g data-part="arrow"><path class="i" d="M24 5 L24 29.4"/><path class="i" d="M11.52 16.92 L24 29.4 L36.48 16.92"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dot"><path d="M18.6 39.4 A5.4 5.4 0 1 0 29.4 39.4 A5.4 5.4 0 1 0 18.6 39.4 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g><g data-part="arrow"><path d="M24 5 L24 29.4" fill="none" stroke="#FF8A3D"/><path d="M11.52 16.92 L24 29.4 L36.48 16.92" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {dot: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.4], hold: 60, sfx: "arrive"}, {verb: "pop", part: "dot", scale: 1.25, delay: 190, tone: "pop", sfx: "none"}],
};

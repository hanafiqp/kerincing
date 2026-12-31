// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "grid-2x2-simple",
  label: "Grid 2x2 simple",
  group: "Layout",
  story: "One tile pops",
  color: "#5B7CFF",
  accent: "#FFB52E",
  body: "ui",
  size: 0.7,
  simple: "grid-2x2",
  line: `<g data-part="one"><path class="s" d="M8.5 5 H16 A3.5 3.5 0 0 1 19.5 8.5 V16 A3.5 3.5 0 0 1 16 19.5 H8.5 A3.5 3.5 0 0 1 5 16 V8.5 A3.5 3.5 0 0 1 8.5 5 Z"/></g><g data-part="rest"><path class="s" d="M32 5 H39.5 A3.5 3.5 0 0 1 43 8.5 V16 A3.5 3.5 0 0 1 39.5 19.5 H32 A3.5 3.5 0 0 1 28.5 16 V8.5 A3.5 3.5 0 0 1 32 5 Z"/><path class="s" d="M8.5 28.5 H16 A3.5 3.5 0 0 1 19.5 32 V39.5 A3.5 3.5 0 0 1 16 43 H8.5 A3.5 3.5 0 0 1 5 39.5 V32 A3.5 3.5 0 0 1 8.5 28.5 Z"/><path class="s" d="M32 28.5 H39.5 A3.5 3.5 0 0 1 43 32 V39.5 A3.5 3.5 0 0 1 39.5 43 H32 A3.5 3.5 0 0 1 28.5 39.5 V32 A3.5 3.5 0 0 1 32 28.5 Z"/></g>`,
  glyph: `<g data-part="one"><path class="b" d="M8.5 5 H16 A3.5 3.5 0 0 1 19.5 8.5 V16 A3.5 3.5 0 0 1 16 19.5 H8.5 A3.5 3.5 0 0 1 5 16 V8.5 A3.5 3.5 0 0 1 8.5 5 Z"/></g><g data-part="rest"><path class="b" d="M32 5 H39.5 A3.5 3.5 0 0 1 43 8.5 V16 A3.5 3.5 0 0 1 39.5 19.5 H32 A3.5 3.5 0 0 1 28.5 16 V8.5 A3.5 3.5 0 0 1 32 5 Z"/><path class="b" d="M8.5 28.5 H16 A3.5 3.5 0 0 1 19.5 32 V39.5 A3.5 3.5 0 0 1 16 43 H8.5 A3.5 3.5 0 0 1 5 39.5 V32 A3.5 3.5 0 0 1 8.5 28.5 Z"/><path class="b" d="M32 28.5 H39.5 A3.5 3.5 0 0 1 43 32 V39.5 A3.5 3.5 0 0 1 39.5 43 H32 A3.5 3.5 0 0 1 28.5 39.5 V32 A3.5 3.5 0 0 1 32 28.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="one"><path d="M8.5 5 H16 A3.5 3.5 0 0 1 19.5 8.5 V16 A3.5 3.5 0 0 1 16 19.5 H8.5 A3.5 3.5 0 0 1 5 16 V8.5 A3.5 3.5 0 0 1 8.5 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><g data-part="rest"><path d="M32 5 H39.5 A3.5 3.5 0 0 1 43 8.5 V16 A3.5 3.5 0 0 1 39.5 19.5 H32 A3.5 3.5 0 0 1 28.5 16 V8.5 A3.5 3.5 0 0 1 32 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/><path d="M8.5 28.5 H16 A3.5 3.5 0 0 1 19.5 32 V39.5 A3.5 3.5 0 0 1 16 43 H8.5 A3.5 3.5 0 0 1 5 39.5 V32 A3.5 3.5 0 0 1 8.5 28.5 Z" fill="#5B7CFF" stroke="#5B7CFF"/><path d="M32 28.5 H39.5 A3.5 3.5 0 0 1 43 32 V39.5 A3.5 3.5 0 0 1 39.5 43 H32 A3.5 3.5 0 0 1 28.5 39.5 V32 A3.5 3.5 0 0 1 32 28.5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {one: null, rest: null},
  motion: [{verb: "pop", part: "one", scale: 1.2, sfx: "dots"}],
};

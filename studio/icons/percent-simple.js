// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "percent-simple",
  label: "Percent simple",
  group: "Basics",
  story: "Both rings pop",
  color: "#8B6CFF",
  accent: "#FFC83D",
  body: "ui",
  size: 1.2,
  simple: "percent",
  line: `<g data-part="ringA"><path class="s" d="M19.2 13 A6.2 6.2 0 0 1 13 19.2 A6.2 6.2 0 0 1 6.8 13 A6.2 6.2 0 0 1 13 6.8 A6.2 6.2 0 0 1 19.2 13 Z"/></g><g data-part="ringB"><path class="s" d="M41.2 35 A6.2 6.2 0 0 1 35 41.2 A6.2 6.2 0 0 1 28.8 35 A6.2 6.2 0 0 1 35 28.8 A6.2 6.2 0 0 1 41.2 35 Z"/></g><g data-part="slash"><path d="M40 8 L8 40"/></g>`,
  glyph: `<g data-part="ringA"><path class="b" d="M19.2 13 A6.2 6.2 0 0 1 13 19.2 A6.2 6.2 0 0 1 6.8 13 A6.2 6.2 0 0 1 13 6.8 A6.2 6.2 0 0 1 19.2 13 Z"/></g><g data-part="ringB"><path class="b" d="M41.2 35 A6.2 6.2 0 0 1 35 41.2 A6.2 6.2 0 0 1 28.8 35 A6.2 6.2 0 0 1 35 28.8 A6.2 6.2 0 0 1 41.2 35 Z"/></g><g data-part="slash"><path class="i" d="M40 8 L8 40"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ringA"><path d="M19.2 13 A6.2 6.2 0 0 1 13 19.2 A6.2 6.2 0 0 1 6.8 13 A6.2 6.2 0 0 1 13 6.8 A6.2 6.2 0 0 1 19.2 13 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><g data-part="ringB"><path d="M41.2 35 A6.2 6.2 0 0 1 35 41.2 A6.2 6.2 0 0 1 28.8 35 A6.2 6.2 0 0 1 35 28.8 A6.2 6.2 0 0 1 41.2 35 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><g data-part="slash"><path d="M40 8 L8 40" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {ringA: null, ringB: null, slash: null},
  motion: [{verb: "pop", part: "ringA", scale: 1.22, sfx: "percent"}, {verb: "pop", part: "ringB", scale: 1.22, delay: 140, sfx: "none"}],
};

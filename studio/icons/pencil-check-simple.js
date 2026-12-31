// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-check-simple",
  label: "Pencil check simple",
  group: "Basic tools",
  story: "Pencil scribbles, check lands",
  color: "#FFC234",
  accent: "#2FC274",
  body: "wood",
  size: 0.4,
  simple: "pencil-check",
  line: `<g data-part="pencil"><path class="s" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path d="M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path class="ko i" d="M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M23 11.5 L32.5 21" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {pencil: null, mark: null},
  motion: [{verb: "slide", by: [4, 0], hold: 50, sfx: "touch", part: "pencil"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

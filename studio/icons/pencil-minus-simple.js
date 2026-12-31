// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-minus-simple",
  label: "Pencil minus simple",
  group: "Basic tools",
  story: "Pencil scribbles, minus slides",
  color: "#FFC234",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.4,
  simple: "pencil-minus",
  line: `<g data-part="pencil"><path class="s" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path d="M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path class="ko i" d="M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M23 11.5 L32.5 21" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {pencil: null, mark: null},
  motion: [{verb: "slide", by: [4, 0], hold: 50, sfx: "touch", part: "pencil"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};

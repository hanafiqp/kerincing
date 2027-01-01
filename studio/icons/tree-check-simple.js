// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tree-check-simple",
  label: "Tree check simple",
  group: "Plant & pet actions",
  story: "Branches sway, check lands",
  color: "#4DB85C",
  accent: "#FFC83D",
  body: "plant",
  size: 4,
  simple: "tree-check",
  line: `<g data-part="base"><path class="s" d="M13.08 29.32 A7.92 7.92 0 0 1 10 14.36 A11.09 11.09 0 0 1 32 14.36 A7.92 7.92 0 0 1 28.92 29.32 Z"/><path d="M21 38.56 V18.76 M21 25.8 L26.28 20.96"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.08 29.32 A7.92 7.92 0 0 1 10 14.36 A11.09 11.09 0 0 1 32 14.36 A7.92 7.92 0 0 1 28.92 29.32 Z"/><path class="i" d="M21 38.56 L21 29.16"/><path class="ko i" d="M21 29.16 L21 18.76"/><path class="ko i" d="M21 25.8 L26.28 20.96"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.08 29.32 A7.92 7.92 0 0 1 10 14.36 A11.09 11.09 0 0 1 32 14.36 A7.92 7.92 0 0 1 28.92 29.32 Z" fill="#4DB85C" stroke="#4DB85C"/><path d="M21 38.56 L21 29.16" fill="none" stroke="#4DB85C"/><path d="M21 29.16 L21 18.76" fill="none" stroke="#fff"/><path d="M21 25.8 L26.28 20.96" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "wind", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};

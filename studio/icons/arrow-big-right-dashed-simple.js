// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-right-dashed-simple",
  label: "Arrow big right dashed simple",
  group: "Arrow ways",
  story: "Arrow gathers speed right",
  color: "#2F9BFF",
  accent: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-big-right-dashed",
  line: `<g data-part="arrow"><path class="s" d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z"/></g><g data-part="tail"><path d="M12.8 16.3 L12.8 31.7"/><path d="M5.5 16.3 L5.5 31.7"/></g>`,
  glyph: `<g data-part="arrow"><path class="b" d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z"/></g><g data-part="tail"><path class="i" d="M12.8 16.3 L12.8 31.7"/><path class="i" d="M5.5 16.3 L5.5 31.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M42.94 21.82 Q45 24 42.94 26.18 L29.06 40.82 Q27 43 27 40 L27 36 Q27 33 24 33 L21 33 Q18 33 18 30 L18 18 Q18 15 21 15 L24 15 Q27 15 27 12 L27 8 Q27 5 29.06 7.18 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g><g data-part="tail"><path d="M12.8 16.3 L12.8 31.7" fill="none" stroke="#2F9BFF"/><path d="M5.5 16.3 L5.5 31.7" fill="none" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {arrow: null, tail: null},
  motion: [{verb: "slide", part: "tail", by: [2, 0], hold: 40, sfx: "none"}, {verb: "slide", part: "arrow", by: [3.6, 0], hold: 120, sfx: "glide"}],
};

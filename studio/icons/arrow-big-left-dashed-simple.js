// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-left-dashed-simple",
  label: "Arrow big left dashed simple",
  group: "Arrow ways",
  story: "Arrow gathers speed left",
  color: "#FFB21F",
  accent: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-big-left-dashed",
  line: `<g data-part="arrow"><path class="s" d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z"/></g><g data-part="tail"><path d="M35.2 31.7 L35.2 16.3"/><path d="M42.5 31.7 L42.5 16.3"/></g>`,
  glyph: `<g data-part="arrow"><path class="b" d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z"/></g><g data-part="tail"><path class="i" d="M35.2 31.7 L35.2 16.3"/><path class="i" d="M42.5 31.7 L42.5 16.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M5.06 26.18 Q3 24 5.06 21.82 L18.94 7.18 Q21 5 21 8 L21 12 Q21 15 24 15 L27 15 Q30 15 30 18 L30 30 Q30 33 27 33 L24 33 Q21 33 21 36 L21 40 Q21 43 18.94 40.82 Z" fill="#FFB21F" stroke="#FFB21F"/></g><g data-part="tail"><path d="M35.2 31.7 L35.2 16.3" fill="none" stroke="#FFB21F"/><path d="M42.5 31.7 L42.5 16.3" fill="none" stroke="#FFB21F"/></g></g></svg>`,
  parts: {arrow: null, tail: null},
  motion: [{verb: "slide", part: "tail", by: [-2, 0], hold: 40, sfx: "none"}, {verb: "slide", part: "arrow", by: [-3.6, 0], hold: 120, sfx: "glide"}],
};

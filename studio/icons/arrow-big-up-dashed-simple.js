// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-up-dashed-simple",
  label: "Arrow big up dashed simple",
  group: "Arrow ways",
  story: "Arrow gathers speed up",
  color: "#3CCB6C",
  accent: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-big-up-dashed",
  line: `<g data-part="arrow"><path class="s" d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z"/></g><g data-part="tail"><path d="M16.3 35.2 L31.7 35.2"/><path d="M16.3 42.5 L31.7 42.5"/></g>`,
  glyph: `<g data-part="arrow"><path class="b" d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z"/></g><g data-part="tail"><path class="i" d="M16.3 35.2 L31.7 35.2"/><path class="i" d="M16.3 42.5 L31.7 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M21.82 5.06 Q24 3 26.18 5.06 L40.82 18.94 Q43 21 40 21 L36 21 Q33 21 33 24 L33 27 Q33 30 30 30 L18 30 Q15 30 15 27 L15 24 Q15 21 12 21 L8 21 Q5 21 7.18 18.94 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g><g data-part="tail"><path d="M16.3 35.2 L31.7 35.2" fill="none" stroke="#3CCB6C"/><path d="M16.3 42.5 L31.7 42.5" fill="none" stroke="#3CCB6C"/></g></g></svg>`,
  parts: {arrow: null, tail: null},
  motion: [{verb: "slide", part: "tail", by: [0, -2], hold: 40, sfx: "none"}, {verb: "slide", part: "arrow", by: [0, -3.6], hold: 120, sfx: "rise"}],
};

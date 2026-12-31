// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-big-down-dashed-simple",
  label: "Arrow big down dashed simple",
  group: "Arrow ways",
  story: "Arrow gathers speed down",
  color: "#FF8A3D",
  accent: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-big-down-dashed",
  line: `<g data-part="arrow"><path class="s" d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z"/></g><g data-part="tail"><path d="M31.7 12.8 L16.3 12.8"/><path d="M31.7 5.5 L16.3 5.5"/></g>`,
  glyph: `<g data-part="arrow"><path class="b" d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z"/></g><g data-part="tail"><path class="i" d="M31.7 12.8 L16.3 12.8"/><path class="i" d="M31.7 5.5 L16.3 5.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M26.18 42.94 Q24 45 21.82 42.94 L7.18 29.06 Q5 27 8 27 L12 27 Q15 27 15 24 L15 21 Q15 18 18 18 L30 18 Q33 18 33 21 L33 24 Q33 27 36 27 L40 27 Q43 27 40.82 29.06 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g><g data-part="tail"><path d="M31.7 12.8 L16.3 12.8" fill="none" stroke="#FF8A3D"/><path d="M31.7 5.5 L16.3 5.5" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {arrow: null, tail: null},
  motion: [{verb: "slide", part: "tail", by: [0, 2], hold: 40, sfx: "none"}, {verb: "slide", part: "arrow", by: [0, 3.6], hold: 120, sfx: "fall"}],
};

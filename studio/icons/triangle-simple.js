// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "triangle-simple",
  label: "Triangle simple",
  group: "Basics",
  story: "Taps its three corners",
  color: "#FFB020",
  body: "metal",
  size: 0.6,
  simple: "triangle",
  line: `<g data-part="sign"><path class="s" d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z"/></g>`,
  glyph: `<g data-part="sign"><path class="b" d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M20.5 9.46 Q24 3.4 27.5 9.46 L41.8 34.24 Q45.3 40.3 38.3 40.3 L9.7 40.3 Q2.7 40.3 6.2 34.24 Z" fill="#FFB020" stroke="#FFB020"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 5], amp: 9, cycles: 3, tone: "bell", pitch: 1760, sfx: "corners"}],
};

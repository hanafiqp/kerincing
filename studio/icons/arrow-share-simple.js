// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-share-simple",
  label: "Arrow share simple",
  group: "Arrow ways",
  story: "Bends off to someone else",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-share",
  line: `<g data-part="arrow"><path class="liq" d="M8 42 L8.5 36 Q9 30 12.45 25.07 L12.5 25 Q16 20 21.92 18.52 L22 18.5 Q28 17 34.18 17 L42.4 17 M29.92 29.48 L42.4 17 L29.92 4.52"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M8 42 L8.5 36 Q9 30 12.45 25.07 L12.5 25 Q16 20 21.92 18.52 L22 18.5 Q28 17 34.18 17 L42.4 17"/><path class="i o" d="M29.92 29.48 L42.4 17 L29.92 4.52"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M8 42 L8.5 36 Q9 30 12.45 25.07 L12.5 25 Q16 20 21.92 18.52 L22 18.5 Q28 17 34.18 17 L42.4 17" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M29.92 29.48 L42.4 17 L29.92 4.52" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3.6, -1], hold: 120, sfx: "sent"}],
};

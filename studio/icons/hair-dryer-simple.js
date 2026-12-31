// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hair-dryer-simple",
  label: "Hair dryer simple",
  group: "Spa & wellness",
  story: "Lights up, then slides out and back",
  color: "#F25C54",
  simple: "hair-dryer",
  line: `<path class="s" d="M14 11 L24 7 H33 A10.5 10.5 0 0 1 33 28 H24 L14 24 Z"/><path d="M24 7 V28 M25.5 28 V39 A4 4 0 0 0 29.5 43 H31 A4 4 0 0 0 35 39 V28"/><g data-part="air"><path d="M4.5 9.5 L6.8 10.5 M4.5 17.5 H6.8 M4.5 25.5 L6.8 24.5"/></g>`,
  glyph: `<path class="b" d="M14 11 L24 7 H33 A10.5 10.5 0 0 1 33 28 H24 L14 24 Z"/><path class="i" d="M25.5 28 V39 A4 4 0 0 0 29.5 43 H31 A4 4 0 0 0 35 39 V28"/><g data-part="air"><path class="i" d="M4.5 9.5 L6.8 10.5"/><path class="i" d="M4.5 17.5 H6.8"/><path class="i" d="M4.5 25.5 L6.8 24.5"/></g><path class="ko i" d="M24 7 V28"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 11 L24 7 H33 A10.5 10.5 0 0 1 33 28 H24 L14 24 Z" fill="#F25C54" stroke="#F25C54"/><path d="M25.5 28 V39 A4 4 0 0 0 29.5 43 H31 A4 4 0 0 0 35 39 V28" fill="none" stroke="#F25C54"/><g data-part="air"><path d="M4.5 9.5 L6.8 10.5" fill="none" stroke="#F25C54"/><path d="M4.5 17.5 H6.8" fill="none" stroke="#F25C54"/><path d="M4.5 25.5 L6.8 24.5" fill="none" stroke="#F25C54"/></g><path d="M24 7 V28" fill="none" stroke="#fff"/></g></svg>`,
  parts: {air: null},
  motion: [{verb: "light", glow: "air", hold: 800, tone: "hum", sfx: "click"}, {verb: "slide", part: "air", by: [-1.5, 0], hold: 600, material: "none"}],
};

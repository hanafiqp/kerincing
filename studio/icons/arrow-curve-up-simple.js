// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-curve-up-simple",
  label: "Arrow curve up simple",
  group: "Arrows & navigation",
  story: "Swings upward",
  color: "#2FC274",
  body: "ui",
  size: 0.2,
  simple: "arrow-curve-up",
  line: `<g data-part="all"><g data-part="arrow"><path class="liq" d="M6 41 L12.87 40.43 Q18 40 22.5 37.5 L22.88 37.29 Q27 35 29.5 31 Q32 27 32.93 22.37 L34 17"/><path class="liq" d="M34 17 L35.65 5.21 M42.39 19.69 L35.65 5.21 L26.35 17.93"/></g></g>`,
  glyph: `<g data-part="all"><g data-part="arrow"><path class="i o" d="M6 41 L12.87 40.43 Q18 40 22.5 37.5 L22.88 37.29 Q27 35 29.5 31 Q32 27 32.93 22.37 L34 17"/><path class="i o" d="M34 17 L35.65 5.21"/><path class="i o" d="M42.39 19.69 L35.65 5.21 L26.35 17.93"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="arrow"><path d="M6 41 L12.87 40.43 Q18 40 22.5 37.5 L22.88 37.29 Q27 35 29.5 31 Q32 27 32.93 22.37 L34 17" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M34 17 L35.65 5.21" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M42.39 19.69 L35.65 5.21 L26.35 17.93" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {all: null, arrow: "all"},
  motion: [{verb: "ring", part: "all", pivot: [6, 42], amp: 9, cycles: 2, tone: "none", sfx: "rise"}],
};
